import 'dart:async';

import 'package:flutter/material.dart';

import '../../core/api_client.dart';
import '../../core/notifications.dart';
import '../../core/storage.dart';
import '../consent/consent_screen.dart';

class AlertsScreen extends StatefulWidget {
  const AlertsScreen({super.key});

  @override
  State<AlertsScreen> createState() => _AlertsScreenState();
}

class _AlertsScreenState extends State<AlertsScreen> {
  Timer? _timer;
  List<dynamic> _tramites = [];
  List<dynamic> _avisos = [];
  final Set<String> _suscritos = {};
  bool _cargando = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    _cargar(notificar: false);
    _timer = Timer.periodic(
      const Duration(minutes: 10),
      (_) => _cargar(notificar: true),
    );
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  Future<void> _cargar({required bool notificar}) async {
    final userId = Storage.userId;
    if (userId == null) {
      setState(() => _error = 'Aún no hay consentimiento registrado.');
      return;
    }
    setState(() {
      _cargando = true;
      _error = null;
    });
    try {
      final tramites = await ApiClient.tramites();
      final avisos = await ApiClient.alerts(userId);
      final suscripciones = await ApiClient.subscriptions(userId);
      final anteriores = Storage.alertCount;
      if (notificar && avisos.length > anteriores) {
        final nuevo = avisos.first as Map<String, dynamic>;
        await mostrarAviso(
          'Cambio en una fuente oficial',
          nuevo['message'] as String,
        );
      }
      await Storage.setAlertCount(avisos.length);
      if (!mounted) return;
      setState(() {
        _tramites = tramites;
        _avisos = avisos;
        _suscritos
          ..clear()
          ..addAll(suscripciones.cast<String>());
      });
    } catch (e) {
      if (mounted) setState(() => _error = e.toString());
    } finally {
      if (mounted) setState(() => _cargando = false);
    }
  }

  Future<void> _suscribir(String tramiteId) async {
    final userId = Storage.userId;
    if (userId == null) return;
    try {
      await ApiClient.subscribe(userId, tramiteId);
      if (mounted) {
        setState(() => _suscritos.add(tramiteId));
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Aviso activado para este trámite')),
        );
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('No se pudo suscribir: $e')),
        );
      }
    }
  }

  Future<void> _eliminarDatos() async {
    final confirmar = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Eliminar mis datos'),
        content: const Text(
          'Se borrarán tu identificador, teléfono, suscripciones y avisos (derecho ARCO).',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('Cancelar'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('Eliminar'),
          ),
        ],
      ),
    );
    if (confirmar != true) return;

    final userId = Storage.userId;
    if (userId != null) {
      try {
        await ApiClient.deleteUser(userId);
      } catch (_) {}
    }
    await Storage.setUserId(null);
    await Storage.setPhone(null);
    await Storage.setConsent(false);
    await Storage.setAlertCount(0);
    if (!mounted) return;
    Navigator.of(context).pushReplacement(
      MaterialPageRoute(builder: (_) => const ConsentScreen()),
    );
  }

  @override
  Widget build(BuildContext context) {
    return RefreshIndicator(
      onRefresh: () => _cargar(notificar: false),
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text(
                'Avisos de cambios',
                style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
              ),
              IconButton(
                tooltip: 'Actualizar',
                onPressed: _cargando ? null : () => _cargar(notificar: false),
                icon: const Icon(Icons.refresh),
              ),
            ],
          ),
          if (_error != null)
            Text(_error!, style: const TextStyle(color: Colors.red)),
          const SizedBox(height: 8),
          const Text(
            'Recibe un aviso cuando cambie la información oficial de los trámites que consultas.',
          ),
          const SizedBox(height: 12),
          ..._tramites.map((item) {
            final tramite = item as Map<String, dynamic>;
            final id = tramite['id'] as String;
            return Card(
              child: ListTile(
                title: Text(tramite['titulo'] as String),
                subtitle: Text('${tramite['entidad']} · ${tramite['fecha']}'),
                trailing: _suscritos.contains(id)
                    ? const Icon(Icons.check_circle, color: Colors.green)
                    : TextButton(
                        onPressed: () => _suscribir(id),
                        child: const Text('Activar'),
                      ),
              ),
            );
          }),
          const SizedBox(height: 20),
          Text(
            'Avisos recibidos (${_avisos.length})',
            style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
          ),
          if (_avisos.isEmpty) const Text('Todavía no hay avisos.'),
          ..._avisos.map((aviso) {
            final mapa = aviso as Map<String, dynamic>;
            return ListTile(
              leading: const Icon(Icons.info_outline),
              title: Text(mapa['message'] as String),
              subtitle: Text(mapa['created_at'].toString().substring(0, 10)),
            );
          }),
          const SizedBox(height: 24),
          OutlinedButton.icon(
            onPressed: _eliminarDatos,
            icon: const Icon(Icons.delete_forever),
            label: const Text('Eliminar todos mis datos (ARCO)'),
          ),
        ],
      ),
    );
  }
}

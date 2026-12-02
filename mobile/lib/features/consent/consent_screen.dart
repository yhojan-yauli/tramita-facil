import 'package:flutter/material.dart';

import '../../core/api_client.dart';
import '../../core/storage.dart';
import '../home/home_screen.dart';

class ConsentScreen extends StatefulWidget {
  const ConsentScreen({super.key});

  @override
  State<ConsentScreen> createState() => _ConsentScreenState();
}

class _ConsentScreenState extends State<ConsentScreen> {
  bool _acepto = false;
  bool _cargando = false;
  String? _error;
  final _telefono = TextEditingController();

  @override
  void dispose() {
    _telefono.dispose();
    super.dispose();
  }

  Future<void> _continuar() async {
    if (!_acepto) {
      setState(() => _error = 'Debes aceptar el uso mínimo de datos para continuar.');
      return;
    }
    setState(() {
      _cargando = true;
      _error = null;
    });
    try {
      final id = await ApiClient.consent(
        accepted: true,
        phone: _telefono.text.trim().isEmpty ? null : _telefono.text.trim(),
      );
      await Storage.setUserId(id);
      await Storage.setPhone(_telefono.text.trim().isEmpty ? null : _telefono.text);
      await Storage.setConsent(true);
      if (!mounted) return;
      Navigator.of(context).pushReplacement(
        MaterialPageRoute(builder: (_) => const HomeScreen()),
      );
    } catch (e) {
      setState(() => _error = e.toString());
    } finally {
      if (mounted) setState(() => _cargando = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Antes de empezar')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Privacidad y consentimiento',
              style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            const Text(
              'HDTIC guarda solo lo indispensable: un identificador anónimo y, '
              'si lo autorizas, tu número de teléfono para avisos. No guarda '
              'audios ni usa tus conversaciones para entrenar modelos. Puedes '
              'eliminar tus datos cuando quieras desde la pestaña Avisos.',
            ),
            const SizedBox(height: 20),
            TextField(
              controller: _telefono,
              keyboardType: TextInputType.phone,
              decoration: const InputDecoration(
                labelText: 'Teléfono (opcional, solo para avisos)',
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 8),
            CheckboxListTile(
              value: _acepto,
              onChanged: (valor) => setState(() => _acepto = valor ?? false),
              title: const Text(
                'Acepto el tratamiento mínimo de mis datos para usar el asistente',
              ),
            ),
            if (_error != null)
              Padding(
                padding: const EdgeInsets.only(top: 8),
                child: Text(_error!, style: const TextStyle(color: Colors.red)),
              ),
            const SizedBox(height: 20),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                onPressed: _cargando ? null : _continuar,
                child: _cargando
                    ? const CircularProgressIndicator()
                    : const Text('Continuar'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

import 'dart:convert';

import 'package:http/http.dart' as http;

import 'storage.dart';

class ApiClient {
  static Future<Uri> _uri(String path) async =>
      Uri.parse('${Storage.baseUrl}$path');

  static Map<String, String> get _jsonHeaders => {
        'Content-Type': 'application/json; charset=utf-8',
        'Accept': 'application/json',
      };

  static Future<Map<String, dynamic>> ask(String pregunta) async {
    final response = await http.post(
      await _uri('/api/ask'),
      headers: _jsonHeaders,
      body: jsonEncode({'pregunta': pregunta, 'top_k': 4}),
    );
    _check(response);
    return jsonDecode(utf8.decode(response.bodyBytes)) as Map<String, dynamic>;
  }

  static Future<String> consent({
    required bool accepted,
    String? phone,
  }) async {
    final response = await http.post(
      await _uri('/api/users/consent'),
      headers: _jsonHeaders,
      body: jsonEncode({'accepted': accepted, 'phone': phone}),
    );
    _check(response);
    final data = jsonDecode(utf8.decode(response.bodyBytes)) as Map<String, dynamic>;
    return data['user_id'] as String;
  }

  static Future<void> subscribe(String userId, String tramiteId) async {
    final response = await http.post(
      await _uri('/api/alerts/subscribe'),
      headers: _jsonHeaders,
      body: jsonEncode({'user_id': userId, 'tramite_id': tramiteId}),
    );
    _check(response);
  }

  static Future<List<dynamic>> subscriptions(String userId) async {
    final response = await http.get(await _uri('/api/subscriptions/$userId'));
    _check(response);
    return jsonDecode(utf8.decode(response.bodyBytes)) as List<dynamic>;
  }

  static Future<List<dynamic>> alerts(String userId) async {
    final response = await http.get(await _uri('/api/alerts/$userId'));
    _check(response);
    return jsonDecode(utf8.decode(response.bodyBytes)) as List<dynamic>;
  }

  static Future<List<dynamic>> tramites() async {
    final response = await http.get(await _uri('/api/tramites'));
    _check(response);
    return jsonDecode(utf8.decode(response.bodyBytes)) as List<dynamic>;
  }

  static Future<void> deleteUser(String userId) async {
    final response = await http.delete(await _uri('/api/users/$userId'));
    _check(response);
  }

  static Future<String> transcribe(String filePath) async {
    final uri = await _uri('/api/transcribe');
    final request = http.MultipartRequest('POST', uri)
      ..files.add(await http.MultipartFile.fromPath('file', filePath));
    final streamed = await request.send();
    final response = await http.Response.fromStream(streamed);
    if (response.statusCode == 501) {
      throw Exception(
        'El backend no tiene OPENAI_API_KEY. Usa el micrófono del dispositivo '
        'con la librería record y transcribe en el servidor, o escribe el texto.',
      );
    }
    _check(response);
    final data = jsonDecode(utf8.decode(response.bodyBytes)) as Map<String, dynamic>;
    return data['texto'] as String;
  }

  static void _check(http.Response response) {
    if (response.statusCode >= 200 && response.statusCode < 300) return;
    throw Exception(
      'Error ${response.statusCode}: ${utf8.decode(response.bodyBytes)}',
    );
  }
}

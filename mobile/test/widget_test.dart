import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:hdtic/features/consent/consent_screen.dart';

void main() {
  testWidgets('muestra la pantalla de consentimiento', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: ConsentScreen()));
    expect(find.text('Privacidad y consentimiento'), findsOneWidget);
    expect(find.byType(TextField), findsOneWidget);
  });
}

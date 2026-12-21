import 'dart:io';
import 'package:serverpod/serverpod.dart';

class _Endpoints extends EndpointDispatch {
  @override
  void initializeEndpoints(Server server) {}
}

class _Protocol extends DatabaseSerializationManager {
  @override
  Table? getTableForType(Type type) => null;
  @override
  List<Never> getTargetTableDefinitions() => const [];
}

Future<void> main(List<String> args) async {
  final pod = Serverpod(args, _Protocol(), _Endpoints());
  for (final page in ['', 'docs', 'releases', 'contribute']) {
    pod.webServer.addRoute(
      StaticRoute.file(File('assets/$page/index.html')),
      '/$page',
    );
  }
  pod.webServer.addRoute(StaticRoute.directory(Directory('assets')));
  await pod.start();
}

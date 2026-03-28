<?php
// 1. Permitir cualquier origen (necesario para que localhost pueda consultar)
header("Access-Control-Allow-Origin: *");
// 2. Definir que la respuesta es un JSON
header("Content-Type: application/json; charset=UTF-8");
// 3. Métodos permitidos
header("Access-Control-Allow-Methods: GET");
// 4. Cabeceras permitidas
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");


$servidor = "localhost"; 
$usuario = "u457205913_api_senk_har";
$contrasena = "senk1419_api"; 
$base_de_datos = "u457205913_api_senk"; 

// 3. Crear la conexión
$conexion = new mysqli($servidor, $usuario, $contrasena, $base_de_datos);

// Verificar si hay errores de conexión
if ($conexion->connect_error) {
    // Si falla, devolvemos un JSON con el error para saber qué pasó
    die(json_encode(["error" => "Conexión fallida: " . $conexion->connect_error]));
}

// Para asegurar que los acentos y las ñ (si las hay) salgan bien
$conexion->set_charset("utf8mb4");

// 4. Hacer la consulta a la tabla que acabamos de crear
$sql = "SELECT id, nombre, rol_empresa, biografia, foto, red_social, lenguajes_pistola FROM miembros_equipo";
$resultado = $conexion->query($sql);

// 5. Preparar el arreglo donde guardaremos a los miembros
$miembros = [];

if ($resultado->num_rows > 0) {
    // Si hay resultados, los metemos uno por uno al arreglo
    while($fila = $resultado->fetch_assoc()) {
        $miembros[] = $fila;
    }
}

// 6. Cerrar la conexión para no consumir recursos del servidor
$conexion->close();

// 7. Imprimir todo el equipo en formato JSON
echo json_encode($miembros, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
?>
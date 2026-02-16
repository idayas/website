<?php
require "functions.php";
$uri = parse_url($_SERVER['REQUEST_URI'])['path'];

$routes = [
  "/" => "index.view.php",
  "/artifacts" => "artifacts.view.php",
  "/artifact/{slug}" => "artifact.view.php",
];

echo load_view(handle_routing($uri, $routes));

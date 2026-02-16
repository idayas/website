<?php

function load_view(string $path) {
  if ($path) {
    ob_start();
    include __DIR__ . "/views/" . $path;
    $content = ob_get_clean();
  } else {
    $content = "404 Page Not Found";
  }

  $layout = file_get_contents(__DIR__ . "/layout/layout.php");
  $layout = str_replace("{{content}}", $content, $layout);
  return $layout;
}

function handle_routing($uri, $routes) {
  function match_route($uri, $route)
  {

    // Match any {param} patterns to capture groups
    $pattern = preg_replace('/\{([a-zA-Z0-9_]+)\}/', '(?P<$1>[^/]+)', $route);
    $pattern = '#^' . $pattern . '$#';

    if (preg_match($pattern, $uri, $matches)) {
      return array_filter($matches, 'is_string', ARRAY_FILTER_USE_KEY);
    }

    return false;
  }


  if (array_key_exists($uri, $routes)) {
    $path = $routes[$uri];
  }

  foreach ($routes as $route => $value) {
    if ($params = match_route($uri, $route)) {
      $_GET = array_merge($_GET, $params);
      $path = $value;
      break;
    }
  }

  return $path;
}


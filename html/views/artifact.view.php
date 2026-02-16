<?php
$slug = $_GET["slug"];

function load_artifact(string $slug)
{
  $path = __DIR__ . "/../artifacts/" . $slug . ".md";

  if (!file_exists($path)) {
    return "404 Page Not Found";
  }

  $content = file_get_contents($path);
  return parse_content($content);
}


function parse_content(string $content)
{

  $meta = [];
  if (preg_match('/^---\n(.*?)\n---\n/s', $content, $matches)) {
    $frontmatter = $matches[1];

    preg_match_all('/^(\w+):\s*(.*)$/m', $frontmatter, $pairs, PREG_SET_ORDER);
    foreach ($pairs as $pair) {
      $meta[$pair[1]] = trim($pair[2]);
    }

    $content = preg_replace('/^---\n.*?\n---\n/s', '', $content);
  }

  if ($meta['title']) {
    $content = "<h1 class=\"article-title\">{$meta['title']}</h1>{$content}";
  }

  // Replace ```codeblock``` blocks
  $content = preg_replace(
    '/```codeblock filename=(.*?)\n(.*?)\n```/s',
    '<idayas-codeblock filename="$1">$2</idayas-codeblock>',
    $content
  );

  // Replace ```browser``` blocks
  $content = preg_replace(
    '/```browser\n(.*?)\n```/s',
    '<idayas-browser>$1</idayas-browser>',
    $content
  );

  // Wrap untagged lines in <p>
  $content = preg_replace(
    '/^(?!<|\s*$)(.+)$/m',
    '<p>$1</p>',
    $content
  );

  return ["meta" => $meta, "content" => $content];
}

$artifact = load_artifact($slug);

$content = $artifact["content"];
$meta = $artifact["meta"];

?>

<main class="row-2 col-span-2 container--double-border">
  <article class="artifact">
    <?= $content; ?>
  </article>
</main>

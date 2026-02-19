<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Embed Figma with JavaScript</title>
</head>
<body>

  <div id="iframe-container"></div>

  <script>
    // Create iframe element
    const iframe = document.createElement('iframe');

    // Set iframe attributes
    iframe.src = "https://embed.figma.com/design/aAZAaImkpPJpVwRve80Azw/JEWEAR-(Community)?node-id=1-3&embed-host=share";
    iframe.width = "800";
    iframe.height = "450";
    iframe.style.border = "1px solid rgba(0, 0, 0, 0.1)";
    iframe.allowFullscreen = true;
    iframe.frameBorder = "0"; // Optional: To ensure no border around iframe (same as the ⁠ frameborder="0" ⁠ attribute)

    // Append iframe to the container div
    document.getElementById('iframe-container').appendChild(iframe);
  </script>

</body>
</html>
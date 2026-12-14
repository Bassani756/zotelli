<?php
http_response_code(410);
header('Content-Type: text/plain; charset=UTF-8');
header('X-Robots-Tag: noindex, nofollow');
echo "Conteúdo removido.\n";

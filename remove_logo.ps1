$files = Get-ChildItem -Path "." -Filter "*.html" -Exclude "admin.html" | Select-Object -ExpandProperty FullName

foreach ($file in $files) {
    $content = Get-Content $file -Raw -Encoding UTF8

    # Remove the logo anchor block (all on one line)
    $pattern = '\s*<a href="index\.html" class="logo">.*?</a>'
    $content = [regex]::Replace($content, $pattern, '', [System.Text.RegularExpressions.RegexOptions]::Singleline)

    Set-Content $file $content -Encoding UTF8 -NoNewline
    Write-Host "Done: $file"
}

Write-Host "All pages updated."

$source = "C:\Users\dsilv\Downloads\sequence"
$dest = "C:\Users\dsilv\Downloads\portfolios\scrolly-portfolio\public\sequence"
Remove-Item -Path "$dest\*" -Force
Get-ChildItem -Path "$source\* (2).png" | ForEach-Object {
    $newName = $_.Name -replace "_delay-0.066s \(2\)", ""
    Copy-Item -Path $_.FullName -Destination "$dest\$newName"
}

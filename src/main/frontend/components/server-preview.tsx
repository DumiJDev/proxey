"use client"

interface LocationProps {
  id: string
  path: string
  root: string
  proxyPass: string
  tryFiles: string
  customDirectives: string
}

interface ServerPreviewProps {
  serverName: string
  port: string
  sslEnabled: boolean
  rootDirectory: string
  locations: LocationProps[]
}

export function ServerPreview({serverName, port, sslEnabled, rootDirectory, locations}: ServerPreviewProps) {
  const generateConfig = () => {
    let config = `server {\n`
    config += `    listen ${port}${sslEnabled ? " ssl" : ""};\n`
    config += `    server_name ${serverName};\n`

    if (rootDirectory) {
      config += `    root ${rootDirectory};\n`
    }

    if (sslEnabled) {
      config += `    ssl_certificate /etc/nginx/ssl/${serverName}.crt;\n`
      config += `    ssl_certificate_key /etc/nginx/ssl/${serverName}.key;\n`
      config += `    ssl_protocols TLSv1.2 TLSv1.3;\n`
      config += `    ssl_ciphers HIGH:!aNULL:!MD5;\n`
    }

    config += `\n`

    // Add location blocks
    locations.forEach((location) => {
      config += `    location ${location.path} {\n`

      if (location.root && !location.proxyPass) {
        config += `        root ${location.root};\n`
      }

      if (location.proxyPass) {
        config += `        proxy_pass ${location.proxyPass};\n`
      }

      if (location.tryFiles) {
        config += `        try_files ${location.tryFiles};\n`
      }

      if (location.customDirectives) {
        const directives = location.customDirectives.split("\n")
        directives.forEach((directive) => {
          if (directive.trim()) {
            config += `        ${directive.trim()}\n`
          }
        })
      }

      config += `    }\n\n`
    })

    config += `}`

    return config
  }

  return (
    <pre className="bg-muted p-4 rounded-md text-xs font-mono overflow-auto max-h-[500px] whitespace-pre">
      {generateConfig()}
    </pre>
  )
}

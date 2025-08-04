"use client"

interface ServerProps {
  id: string
  host: string
  port: string
  weight: string
  maxFails: string
  failTimeout: string
  backup: boolean
  down: boolean
}

interface UpstreamPreviewProps {
  upstreamName: string
  algorithm: string
  servers: ServerProps[]
}

export function UpstreamPreview({upstreamName, algorithm, servers}: UpstreamPreviewProps) {
  const generateConfig = () => {
    if (!upstreamName) {
      return "# Please provide an upstream name"
    }

    let config = `upstream ${upstreamName} {\n`

    // Add algorithm directive
    switch (algorithm) {
      case "least-conn":
        config += `    least_conn;\n`
        break
      case "ip-hash":
        config += `    ip_hash;\n`
        break
      case "hash":
        config += `    hash $remote_addr consistent;\n`
        break
      case "random":
        config += `    random two;\n`
        break
      // round-robin is the default, so no directive needed
    }

    // Add server directives
    if (servers.length === 0) {
      config += `    # No servers defined\n`
    } else {
      servers.forEach((server) => {
        if (!server.host) return

        let serverLine = `    server ${server.host}:${server.port}`

        if (server.weight && server.weight !== "1") {
          serverLine += ` weight=${server.weight}`
        }

        if (server.maxFails) {
          serverLine += ` max_fails=${server.maxFails}`
        }

        if (server.failTimeout) {
          serverLine += ` fail_timeout=${server.failTimeout}`
        }

        if (server.backup) {
          serverLine += ` backup`
        }

        if (server.down) {
          serverLine += ` down`
        }

        serverLine += `;\n`
        config += serverLine
      })
    }

    config += `}`

    return config
  }

  return (
    <pre className="bg-muted p-4 rounded-md text-xs font-mono overflow-auto max-h-[500px] whitespace-pre">
      {generateConfig()}
    </pre>
  )
}

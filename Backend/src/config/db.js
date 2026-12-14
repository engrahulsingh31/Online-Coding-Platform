const mongoose = require("mongoose");
const dns = require("dns");

function normalizeMongoUri(uri) {
  if (!uri) return uri;
  const schemeIdx = uri.indexOf("://");
  if (schemeIdx === -1) return uri;

  const afterScheme = uri.slice(schemeIdx + 3);
  const slashIdx = afterScheme.indexOf("/");
  const authority = slashIdx === -1 ? afterScheme : afterScheme.slice(0, slashIdx);
  const rest = slashIdx === -1 ? "" : afterScheme.slice(slashIdx);

  const lastAt = authority.lastIndexOf("@");
  if (lastAt === -1) return uri;

  const userinfo = authority.slice(0, lastAt);
  const host = authority.slice(lastAt + 1);
  const colonIdx = userinfo.indexOf(":");
  if (colonIdx === -1) return uri;

  const user = userinfo.slice(0, colonIdx);
  const rawPass = userinfo.slice(colonIdx + 1);
  // Percent-encode unescaped '@' inside password so MongoDB URI parser does not split host wrongly
  const safePass = rawPass.includes("@") ? encodeURIComponent(rawPass) : rawPass;

  return `${uri.slice(0, schemeIdx + 3)}${user}:${safePass}@${host}${rest}`;
}

async function main() {
  const uri = normalizeMongoUri(process.env.DB_CONNECT_STRING);
  if (!uri) {
    throw new Error("DB_CONNECT_STRING is missing in Backend/.env");
  }

  // Node on Windows can default c-ares DNS to loopback (127.0.0.1), causing querySrv ECONNREFUSED
  if (uri.startsWith("mongodb+srv://")) {
    const servers = dns.getServers();
    if (!servers.length || servers.every((s) => s === "127.0.0.1" || s === "::1")) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  } catch (err) {
    if (uri.startsWith("mongodb+srv://") && /querySrv/i.test(err?.message || "")) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
      return;
    }
    throw err;
  }
}

module.exports = main;

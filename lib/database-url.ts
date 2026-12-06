// Atlas passwords may be pasted with reserved URL characters. Normalize only
// the credentials; retain the cluster, database and connection options.
export function normalizeDatabaseUrl(value: string | undefined) {
  if (!value) return value;
  const prefix = value.match(/^mongodb(?:\+srv)?:\/\//)?.[0];
  if (!prefix) return value;
  const at = value.lastIndexOf("@");
  if (at < prefix.length) return value;
  const credentials = value.slice(prefix.length, at);
  const colon = credentials.indexOf(":");
  if (colon < 0) return value;
  const encode = (part: string) => {
    try { return encodeURIComponent(decodeURIComponent(part)); }
    catch { return encodeURIComponent(part); }
  };
  return prefix + encode(credentials.slice(0, colon)) + ":" +
    encode(credentials.slice(colon + 1)) + value.slice(at);
}

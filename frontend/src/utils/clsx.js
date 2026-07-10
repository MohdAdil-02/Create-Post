// Minimal className joiner — filters falsy values, keeps bundle lean.
export default function clsx(...args) {
  return args.filter(Boolean).join(" ");
}

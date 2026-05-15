/**
 * Smoke-test POST /api/calculate for Personal, Compatibility, and Child.
 * Requires a running Next server on port 3000 (e.g. npm run dev:only).
 */
const base = process.env.MATRIX_VERIFY_URL ?? "http://127.0.0.1:3000";

async function post(body) {
  const res = await fetch(`${base}/api/calculate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  return { res, json };
}

async function main() {
  const checks = [
    {
      name: "Personal",
      body: { mode: "Personal", name: "Alex", dateOfBirth: "1987-01-07" },
      ok: (j) =>
        j.ok === true &&
        j.data?.matrixEngine?.points?.epoint === 3 &&
        j.data?.matrixEngine?.purposes?.soulSearching === 3 &&
        j.data?.healthCard?.rows?.length === 8,
    },
    {
      name: "Compatibility",
      body: { mode: "Compatibility", partner1Date: "1987-01-07", partner2Date: "1990-05-15" },
      ok: (j) => j.ok === true && Array.isArray(j.data?.compatibilityGroups) && j.data.compatibilityGroups.length === 6,
    },
    {
      name: "Child",
      body: { mode: "Child", childName: "Sam", childDateOfBirth: "2015-03-20", gender: "M" },
      ok: (j) => j.ok === true && typeof j.data?.matrixEngine?.points?.epoint === "number",
    },
  ];

  for (const c of checks) {
    const { res, json } = await post(c.body);
    if (!res.ok || !c.ok(json)) {
      console.error(`FAIL: ${c.name}`, res.status, JSON.stringify(json, null, 2));
      process.exit(1);
    }
    console.log(`OK: ${c.name}`);
  }
  console.log("All matrix API smoke checks passed.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

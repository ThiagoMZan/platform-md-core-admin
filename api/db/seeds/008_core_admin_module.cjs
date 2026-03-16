exports.seed = async function seed(knex) {
  const permissions = [{ key: "admin.access", description: "Access admin portal" }];

  for (const row of permissions) {
    const exists = await knex("permissions").where({ key: row.key }).first();
    if (!exists) await knex("permissions").insert(row);
  }
};

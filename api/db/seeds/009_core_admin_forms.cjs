exports.seed = async function seed(knex) {
  const forms = [
    {
      key: "users.edit",
      name: "Users Edit",
      entity_key: "users",
      permission_read: "forms.users.read",
      permission_write: "forms.users.write",
      permission_delete: "forms.users.delete",
      schema: {
        title: "Usuario",
        fields: [
          { key: "id", label: "ID", type: "text", required: false, readonly: true },
          { key: "name", label: "Nome", type: "text", required: true },
          { key: "email", label: "E-mail", type: "email", required: true },
          { key: "password", label: "Senha", type: "password", required: false },
          { key: "inactive", label: "Inativo", type: "checkbox", required: false },
        ],
        sections: [
          { key: "main", title: "Dados Gerais", fields: ["id", "name", "email", "password", "inactive"] }
        ],
        hooks: {
          beforeRender: [],
          afterRender: [],
          beforeSave: ["core.normalizeEmail"],
          afterSave: [],
          beforeDelete: [],
          afterDelete: []
        }
      }
    },
    {
      key: "roles.edit",
      name: "Roles Edit",
      entity_key: "roles",
      permission_read: "forms.roles.read",
      permission_write: "forms.roles.write",
      permission_delete: "forms.roles.delete",
      schema: {
        title: "Role",
        fields: [
          { key: "id", label: "ID", type: "text", required: false, readonly: true },
          { key: "key", label: "Key", type: "text", required: true },
          { key: "name", label: "Nome", type: "text", required: true },
          { key: "description", label: "Descricao", type: "textarea", required: false },
          { key: "inactive", label: "Inativo", type: "checkbox", required: false }
        ],
        sections: [
          { key: "main", title: "Dados Gerais", fields: ["id", "key", "name", "description", "inactive"] }
        ],
        hooks: {
          beforeRender: [],
          afterRender: [],
          beforeSave: [],
          afterSave: [],
          beforeDelete: [],
          afterDelete: []
        }
      }
    }
  ];

  const permissions = [
    { key: "forms.users.read", description: "Read users form" },
    { key: "forms.users.write", description: "Write users form" },
    { key: "forms.users.delete", description: "Delete users form" },
    { key: "forms.roles.read", description: "Read roles form" },
    { key: "forms.roles.write", description: "Write roles form" },
    { key: "forms.roles.delete", description: "Delete roles form" }
  ];

  for (const row of permissions) {
    const exists = await knex("permissions").where({ key: row.key }).first();
    if (!exists) await knex("permissions").insert(row);
  }

  for (const form of forms) {
    const existing = await knex("forms").where({ key: form.key }).first();
    if (!existing) {
      await knex("forms").insert(form);
      continue;
    }

    await knex("forms")
      .where({ key: form.key })
      .update({
        name: form.name,
        entity_key: form.entity_key,
        permission_read: form.permission_read,
        permission_write: form.permission_write,
        permission_delete: form.permission_delete,
        schema: form.schema,
      });
  }
};

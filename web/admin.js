const UsersListPage = () => import("../../../platform-core/web/src/pages/admin/users/UsersListPage.vue");
const UserEditPage = () => import("../../../platform-core/web/src/pages/admin/users/UserEditPage.vue");
const RolesListPage = () => import("../../../platform-core/web/src/pages/admin/roles/RolesListPage.vue");
const RoleEditPage = () => import("../../../platform-core/web/src/pages/admin/roles/RoleEditPage.vue");

export const coreAdminModule = {
  key: "core-admin",
  routes: [
    { path: "users", name: "users.list", component: UsersListPage, meta: { permission: "users.read" } },
    { path: "users/new", name: "users.new", component: UserEditPage, meta: { permission: "users.write" } },
    { path: "users/:id", name: "users.edit", component: UserEditPage, meta: { permission: "users.write" } },
    { path: "roles", name: "roles.list", component: RolesListPage, meta: { permission: "roles.read" } },
    { path: "roles/new", name: "roles.new", component: RoleEditPage, meta: { permission: "roles.write" } },
    { path: "roles/:id", name: "roles.edit", component: RoleEditPage, meta: { permission: "roles.write" } },
  ],
};

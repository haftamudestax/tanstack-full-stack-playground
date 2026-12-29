import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth")({
  beforeLoad: ({ context, location }) => {
    if (!context.authUser) {
      throw redirect({
        href: `/auth/sign-in?redirect=${encodeURIComponent(location.href)}`,
      });
    }
  },

  component: AuthLayout,
});

function AuthLayout() {
  return <Outlet />;
}

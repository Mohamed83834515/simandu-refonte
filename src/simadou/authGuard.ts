// router/guards.ts  (TanStack Router beforeLoad)
import { redirect } from '@tanstack/react-router'
import { useAuthStore } from '@/stores/auth-store'
import { authService } from './allSercices/authService'

export async function requireAuth({
  location,
}: {
  location: { pathname: string; href: string }
}) {
  let user
  try {
    user = await authService.me()
    useAuthStore.getState().setAuthenticated(true)
  } catch {
    useAuthStore.getState().logout()
    throw redirect({
      to: '/sign-in',
      search: { redirect: location.href },
      replace: true,
    })
  }

  // Point focal Projet (niveau 3) : accès restreint aux projets et paramètres personnels
  if (user?.niveau_perso === 3) {
    const isAllowedPath =
      location.pathname.startsWith('/projet-programme/projets') ||
      location.pathname.startsWith('/settings')

    if (!isAllowedPath) {
      throw redirect({
        to: '/projet-programme/projets',
        replace: true,
      })
    }
  }
}

import { UseRouterReturn as UseRouterResult } from '../../../src/router/useRouter'

export const USE_ROUTER_RESULT: UseRouterResult = {
  navigateTo: function (): void {
    throw new Error('Function not implemented.')
  },
  pathname: '',
}

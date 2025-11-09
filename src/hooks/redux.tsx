import type { RootState, AppDispatch } from '../store/store'
import {
  useDispatch,
  type TypedUseSelectorHook,
  useSelector,
} from 'react-redux'

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

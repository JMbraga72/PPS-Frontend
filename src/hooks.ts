import { useDispatch } from "react-redux";
import type { AppDispatch } from "./redux/store/app.redux.store";

export const useAppDispatch = () => useDispatch<AppDispatch>();

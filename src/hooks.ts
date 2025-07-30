import { useDispatch } from "react-redux";
import type { AppDispatch } from "./redux/store/app.redux.store";
import { useLocation } from "react-router-dom";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useQuery = () => new URLSearchParams(useLocation().search);

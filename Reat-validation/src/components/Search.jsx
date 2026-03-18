import { useDispatch, useSelector } from "react-redux";
import { searchUser } from "../assets/redux/userSlice";

export default function Search() {
  const dispatch = useDispatch();
  const keyword = useSelector((state) => state.user.keyword);

  return (
    <div className="w-full sm:w-80">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all shadow-sm"
          placeholder="Tìm theo tên hoặc mã SV..."
          value={keyword}
          onChange={(e) => dispatch(searchUser(e.target.value))}
        />
      </div>
    </div>
  );
}

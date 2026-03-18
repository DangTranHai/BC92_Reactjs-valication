import { useDispatch, useSelector } from "react-redux";
import { deleteUser, selectUser } from "../assets/redux/userSlice";

export default function UserTable() {
  const dispatch = useDispatch();
  const { users, keyword } = useSelector((state) => state.user);

  const filteredUsers = users.filter((user) => {
    const searchStr = keyword.toLowerCase();
    return (
      user.name.toLowerCase().includes(searchStr) ||
      user.id.toLowerCase().includes(searchStr)
    );
  });

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Mã SV</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Họ tên</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Số điện thoại</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Email</th>
            <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Thao tác</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.phone}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                  <button
                    className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-bold rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all shadow-sm shadow-blue-100"
                    onClick={() => dispatch(selectUser(user))}
                  >
                    Sửa
                  </button>
                  <button
                    className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-bold rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all shadow-sm shadow-red-100"
                    onClick={() => {
                      if (window.confirm("Bạn có chắc chắn muốn xóa sinh viên này?")) {
                        dispatch(deleteUser(user.id));
                      }
                    }}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="px-6 py-12 text-center text-sm text-gray-500 italic">
                {users.length === 0 ? "Chưa có sinh viên nào." : "Không tìm thấy sinh viên phù hợp."}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

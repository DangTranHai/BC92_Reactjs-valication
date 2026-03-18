import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser, updateUser, resetSelectedUser } from "../assets/redux/userSlice";

export default function UserForm() {
  const dispatch = useDispatch();
  const { users, selectedUser } = useSelector((state) => state.user);

  const initialForm = {
    id: "",
    name: "",
    phone: "",
    email: "",
  };

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedUser) {
      setForm(selectedUser);
      setErrors({});
    } else {
      setForm(initialForm);
    }
  }, [selectedUser]);

  const validate = () => {
    let newErrors = {};
    if (!form.id.trim()) newErrors.id = "Mã sinh viên không được để trống";
    else if (!selectedUser && users.some((u) => u.id === form.id)) newErrors.id = "Mã sinh viên đã tồn tại";

    if (!form.name.trim()) newErrors.name = "Họ tên không được để trống";
    else if (!/^[\p{L}\s]+$/u.test(form.name)) newErrors.name = "Họ tên chỉ được chứa chữ cái";

    if (!form.phone.trim()) newErrors.phone = "Số điện thoại không được để trống";
    else if (!/^\d{10,11}$/.test(form.phone)) newErrors.phone = "Số điện thoại phải là số và từ 10-11 ký tự";

    if (!form.email.trim()) newErrors.email = "Email không được để trống";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Email không hợp lệ";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (selectedUser) dispatch(updateUser(form));
    else dispatch(addUser(form));
    setForm(initialForm);
    setErrors({});
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gray-800 px-6 py-4">
        <h3 className="text-xl font-bold text-white tracking-wide">
          Thông tin sinh viên
        </h3>
      </div>
      <div className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Mã SV</label>
              <input
                type="text"
                name="id"
                value={form.id}
                onChange={handleChange}
                disabled={!!selectedUser}
                className={`block w-full px-4 py-3 rounded-lg border ${errors.id ? "border-red-500 ring-red-100" : "border-gray-300 ring-blue-50"} focus:ring-4 focus:border-primary-500 focus:outline-none transition-all disabled:bg-gray-50 disabled:text-gray-500`}
                placeholder="Nhập mã sinh viên"
              />
              {errors.id && <p className="mt-1 text-sm text-red-500 font-medium">{errors.id}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Họ tên</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className={`block w-full px-4 py-3 rounded-lg border ${errors.name ? "border-red-500 ring-red-100" : "border-gray-300 ring-blue-50"} focus:ring-4 focus:border-primary-500 focus:outline-none transition-all`}
                placeholder="Nhập họ tên"
              />
              {errors.name && <p className="mt-1 text-sm text-red-500 font-medium">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Số điện thoại</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className={`block w-full px-4 py-3 rounded-lg border ${errors.phone ? "border-red-500 ring-red-100" : "border-gray-300 ring-blue-50"} focus:ring-4 focus:border-primary-500 focus:outline-none transition-all`}
                placeholder="Nhập số điện thoại"
              />
              {errors.phone && <p className="mt-1 text-sm text-red-500 font-medium">{errors.phone}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input
                type="text"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={`block w-full px-4 py-3 rounded-lg border ${errors.email ? "border-red-500 ring-red-100" : "border-gray-300 ring-blue-50"} focus:ring-4 focus:border-primary-500 focus:outline-none transition-all`}
                placeholder="Nhập email"
              />
              {errors.email && <p className="mt-1 text-sm text-red-500 font-medium">{errors.email}</p>}
            </div>
          </div>
          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <button
              type="submit"
              className={`px-8 py-3 rounded-lg text-white font-bold text-lg shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0 ${selectedUser ? "bg-cyan-600 hover:bg-cyan-700 shadow-cyan-100" : "bg-green-600 hover:bg-green-700 shadow-green-100"}`}
            >
              {selectedUser ? "Cập nhật" : "Thêm sinh viên"}
            </button>
            {selectedUser && (
              <button
                type="button"
                className="px-8 py-3 rounded-lg text-gray-700 bg-gray-100 font-bold text-lg hover:bg-gray-200 transition-all shadow-md shadow-gray-100"
                onClick={() => dispatch(resetSelectedUser())}
              >
                Hủy chỉnh sửa
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

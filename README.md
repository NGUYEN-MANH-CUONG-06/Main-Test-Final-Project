# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);

//employeeApi.ts
// import { api } from "../lib/api";

// // Định nghĩa chuẩn cho dữ liệu Employee
// export type Employee = {
//   id: string;
//   fullName: string;
//   department: string;
//   gender: string;
// };

// // Kiểu dữ liệu khi tạo mới (thường không cần truyền id vì MockAPI tự tạo)
// export type EmployeePayload = Omit<Employee, "id">;

// export const employeeApi = {
//   // GET /employees
//   getAll: async (): Promise<Employee[]> => {
//     const { data } = await api.get("/employees");
//     return data;
//   },

//   // POST /employees
//   create: async (payload: EmployeePayload): Promise<Employee> => {
//     const { data } = await api.post("/employees", payload);
//     return data;
//   },

//   // PUT /employees/:id
//   update: async (
//     id: string,
//     payload: Partial<EmployeePayload>,
//   ): Promise<Employee> => {
//     const { data } = await api.put(`/employees/${id}`, payload);
//     return data;
//   },

//   // DELETE /employees/:id
//   delete: async (id: string): Promise<Employee> => {
//     const { data } = await api.delete(`/employees/${id}`);
//     return data;
//   },
// };

// EmployeeList.tsx
// import React, { useEffect, useState } from "react";
// import { employeeApi, type Employee } from "../services/employeeApi";

// interface EmployeeListProps {
//   refreshTrigger: number;
//   onEdit: (employee: Employee) => void;
//   onDeleteSuccess: () => void;
// }

// export const EmployeeList: React.FC<EmployeeListProps> = ({
//   refreshTrigger,
//   onEdit,
//   onDeleteSuccess,
// }) => {
//   const [employees, setEmployees] = useState<Employee[]>([]);
//   const [isLoading, setIsLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   // 1. Thêm State để lưu từ khóa tìm kiếm
//   const [searchTerm, setSearchTerm] = useState<string>("");

//   useEffect(() => {
//     const fetchEmployees = async () => {
//       try {
//         setIsLoading(true);
//         const data = await employeeApi.getAll();
//         setEmployees(data.reverse());
//       } catch {
//         // Đã xóa biến err để fix warning 'err is defined but never used'
//         setError("Không thể tải danh sách nhân viên. Vui lòng thử lại sau!");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchEmployees();
//   }, [refreshTrigger]);

//   const handleDelete = async (id: string, name: string) => {
//     if (
//       !window.confirm(
//         `⚠️ Bạn có chắc chắn muốn xóa nhân viên "${name}" không? Hành động này không thể hoàn tác.`,
//       )
//     ) {
//       return;
//     }

//     try {
//       await employeeApi.delete(id);
//       alert("🗑️ Xóa nhân viên thành công!");
//       onDeleteSuccess();
//     } catch {
//       alert("❌ Lỗi khi xóa nhân viên!");
//     }
//   };

//   // 2. LOGIC TÌM KIẾM: Lọc danh sách dựa trên từ khóa (không phân biệt hoa/thường)
//   const filteredEmployees = employees.filter((emp) =>
//     emp.fullName.toLowerCase().includes(searchTerm.toLowerCase()),
//   );

//   if (isLoading)
//     return (
//       <div style={{ padding: "20px", textAlign: "center" }}>
//         ⏳ Đang tải dữ liệu...
//       </div>
//     );
//   if (error)
//     return <div style={{ color: "red", padding: "20px" }}>❌ {error}</div>;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>📋 Danh sách nhân viên ({employees.length})</h2>

//       {/* 3. Ô NHẬP TỪ KHÓA TÌM KIẾM */}
//       <div style={{ marginBottom: "15px" }}>
//         <input
//           type="text"
//           placeholder="🔍 Tìm kiếm theo tên nhân viên..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           style={{
//             padding: "8px 12px",
//             width: "100%",
//             maxWidth: "300px",
//             borderRadius: "4px",
//             border: "1px solid #ccc",
//             outline: "none",
//           }}
//         />
//       </div>

//       {!Array.isArray(employees) || employees.length === 0 ? (
//         <p>Chưa có nhân viên nào trên hệ thống.</p>
//       ) : filteredEmployees.length === 0 ? (
//         // 4. Báo lỗi nếu gõ từ khóa mà không tìm thấy ai
//         <p style={{ color: "#555", fontStyle: "italic" }}>
//           Không tìm thấy nhân viên nào khớp với từ khóa "{searchTerm}".
//         </p>
//       ) : (
//         <table
//           border={1}
//           cellPadding={10}
//           style={{
//             width: "100%",
//             borderCollapse: "collapse",
//             textAlign: "left",
//           }}
//         >
//           <thead>
//             <tr style={{ backgroundColor: "#f4f4f4" }}>
//               <th>ID</th>
//               <th>Họ và Tên</th>
//               <th>Phòng ban</th>
//               <th>Giới tính</th>
//               <th>Hành động</th>
//             </tr>
//           </thead>
//           <tbody>
//             {/* 5. Render danh sách ĐÃ LỌC (filteredEmployees) thay vì danh sách gốc */}
//             {filteredEmployees.map((emp) => (
//               <tr key={emp.id}>
//                 <td>{emp.id}</td>
//                 <td>
//                   <strong>{emp.fullName}</strong>
//                 </td>
//                 <td>{emp.department}</td>
//                 <td>
//                   {emp.gender === "Male"
//                     ? "Nam"
//                     : emp.gender === "Female"
//                       ? "Nữ"
//                       : "Khác"}
//                 </td>
//                 <td>
//                   <button
//                     onClick={() => onEdit(emp)}
//                     style={{
//                       marginRight: "8px",
//                       cursor: "pointer",
//                       padding: "4px 8px",
//                     }}
//                   >
//                     ✏️ Sửa
//                   </button>
//                   <button
//                     onClick={() => handleDelete(emp.id, emp.fullName)}
//                     style={{
//                       color: "red",
//                       cursor: "pointer",
//                       padding: "4px 8px",
//                     }}
//                   >
//                     🗑️ Xóa
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default EmployeeList;
```

<!-- //EmployeeForm.tsx -->

<!-- import React, { useState, useEffect } from "react";
// Lưu ý: Đảm bảo bạn đã export type Employee từ file employeeApi
import {
  employeeApi,
  type EmployeePayload,
  type Employee,
} from "../services/employeeApi";

interface EmployeeFormProps {
  initialData?: Employee | null; // Dữ liệu truyền vào khi bấm "Sửa"
  onSuccess: () => void; // Gọi khi lưu thành công để refresh danh sách
  onCancelEdit: () => void; // Gọi khi bấm nút "Hủy"
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({
  initialData,
  onSuccess,
  onCancelEdit,
}) => {
  const [formData, setFormData] = useState<EmployeePayload>({
    fullName: "",
    department: "",
    gender: "Male",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Lắng nghe sự thay đổi của initialData
  // Nếu có dữ liệu truyền vào -> Đổ vào form để sửa
  // Nếu initialData bị null -> Làm trắng form để thêm mới
  useEffect(() => {
    if (initialData) {
      setFormData({
        fullName: initialData.fullName,
        department: initialData.department,
        gender: initialData.gender,
      });
    } else {
      setFormData({ fullName: "", department: "", gender: "Male" });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.department.trim()) {
      alert("⚠️ Vui lòng nhập đầy đủ tên và phòng ban!");
      return;
    }

    try {
      setIsSubmitting(true);

      // 2. Phân nhánh logic: Sửa hoặc Thêm mới
      if (initialData) {
        await employeeApi.update(initialData.id, formData);
        alert("✅ Cập nhật nhân viên thành công!");
      } else {
        await employeeApi.create(formData);
        alert("🎉 Thêm nhân viên thành công!");
      }

      // Xóa trắng form sau khi thành công
      setFormData({ fullName: "", department: "", gender: "Male" });
      onSuccess();
    } catch (error) {
      console.error("Lỗi khi lưu nhân viên:", error);
      alert("❌ Lưu thất bại, vui lòng kiểm tra lại!");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. Đổi màu nền form để người dùng dễ nhận biết đang ở chế độ nào
  const isEditing = !!initialData;

  return (
    <div
      style={{
        padding: "20px",
        borderBottom: "2px solid #eee",
        marginBottom: "20px",
        backgroundColor: isEditing ? "#f0f8ff" : "transparent",
        borderRadius: "8px",
      }}
    >
      <h3>{isEditing ? "✏️ Cập Nhật Nhân Viên" : "➕ Thêm Nhân Viên Mới"}</h3>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          name="fullName"
          placeholder="Họ và tên..."
          value={formData.fullName}
          onChange={handleChange}
          required
          style={{ padding: "8px" }}
        />

        <input
          type="text"
          name="department"
          placeholder="Phòng ban (VD: IT, HR)..."
          value={formData.department}
          onChange={handleChange}
          required
          style={{ padding: "8px" }}
        />

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          style={{ padding: "8px" }}
        >
          <option value="Male">Nam</option>
          <option value="Female">Nữ</option>
          <option value="Other">Khác</option>
        </select>

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            padding: "8px 16px",
            cursor: isSubmitting ? "not-allowed" : "pointer",
            backgroundColor: isEditing ? "#007bff" : "#28a745",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          {isSubmitting
            ? "⏳ Đang lưu..."
            : isEditing
              ? "Cập nhật"
              : "Lưu nhân viên"}
        </button>

        {/* 4. Nút Hủy chỉ xuất hiện khi đang Sửa */}
        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            disabled={isSubmitting}
            style={{
              padding: "8px 16px",
              cursor: "pointer",
              backgroundColor: "#6c757d",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Hủy
          </button>
        )}
      </form>
    </div>
  );
};

export default EmployeeForm; -->

<!-- App.tsx -->
<!-- import React, { useState } from "react";
import EmployeeList from "./components/EmployeeList";
import { type Employee } from "./services/employeeApi";
import EmployeeForm from "./components/EmployeeForm";

function App() {
  // Biến đếm để kích hoạt EmployeeList gọi lại API
  const [refreshKey, setRefreshKey] = useState(0);

  // Lưu trữ nhân viên đang được bấm "Sửa"
  // null = Đang ở chế độ Thêm mới
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  // Hàm được gọi khi Thêm, Sửa hoặc Xóa thành công
  const handleSuccess = () => {
    setRefreshKey((prev) => prev + 1);
    setEditingEmployee(null); // Trả form về trạng thái Thêm Mới
  };

  return (
    <div
      style={{ maxWidth: "800px", margin: "0 auto", fontFamily: "sans-serif" }}
    >
      <h1 style={{ textAlign: "center" }}>🏢 Quản lý Nhân sự (HRM Lite)</h1>

      {/* Khối Form */}
      <EmployeeForm
        initialData={editingEmployee}
        onSuccess={handleSuccess}
        onCancelEdit={() => setEditingEmployee(null)}
      />

      {/* Khối Danh sách */}
      <EmployeeList
        refreshTrigger={refreshKey}
        onEdit={(emp) => setEditingEmployee(emp)}
        onDeleteSuccess={handleSuccess}
      />
    </div>
  );
}

export default App; -->

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  employeeSchema,
  updateEmployeeSchema,
  type EmployeeFormData,
  type UpdateEmployeeFormData,
} from "../../schemas/Employee.schema";

import "./EmployeeForm.scss";

import EmployeeInput from "./EmployeeInput";
import EmployeeSelect from "./EmployeeSelect";

import type { EmployeeFormProps } from "../../interfaces/Employee.interface";

import { EmployeeRole } from "../../store/employees/enums/EmployeeRole";
import { EmployeeStatus } from "../../store/employees/enums/EmployeeStatus";

import { useAppDispatch } from "../../store/store";
import {
  createEmployee,
  updateEmployee,
} from "../../store/employees/employeeThunk";

const EmployeeForm = ({
  mode,
  onCancel,
  employee,
  onSuccess,
}: EmployeeFormProps) => {
  const dispatch = useAppDispatch();

  const createForm = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),

    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      role: EmployeeRole.ADMIN,
      status: EmployeeStatus.ACTIVE,
      password: "",
      confirmPassword: "",
    },
  });

  const updateForm = useForm<UpdateEmployeeFormData>({
    resolver: zodResolver(updateEmployeeSchema),

    defaultValues: {
      firstName: employee?.firstName ?? "",
      lastName: employee?.lastName ?? "",
      email: employee?.email ?? "",
      phone: employee?.phone ?? "",
      role: employee?.role ?? EmployeeRole.ADMIN,
      status: employee?.status ?? EmployeeStatus.ACTIVE,
    },
  });

  const onCreateSubmit = async (data: EmployeeFormData) => {
    const result = await dispatch(createEmployee(data));

    if (createEmployee.fulfilled.match(result)) {
      onSuccess();
      onCancel();
    }
  };

  const onUpdateSubmit = async (data: UpdateEmployeeFormData) => {
    if (!employee) return;

    const result = await dispatch(
      updateEmployee({
        id: employee.id,
        data,
      }),
    );

    if (updateEmployee.fulfilled.match(result)) {
      onSuccess();
      onCancel();
    }
  };

  if (mode === "create") {
    const {
      register,
      handleSubmit,
      formState: { errors },
    } = createForm;

    return (
      <form className="employee_form" onSubmit={handleSubmit(onCreateSubmit)}>
        <div className="employee_form_inputs">
          <EmployeeInput
            label="First Name"
            placeholder="Enter first name"
            {...register("firstName")}
            error={errors.firstName?.message}
          />

          <EmployeeInput
            label="Last Name"
            placeholder="Enter last name"
            {...register("lastName")}
            error={errors.lastName?.message}
          />

          <EmployeeInput
            label="Email"
            type="email"
            placeholder="Enter email"
            {...register("email")}
            error={errors.email?.message}
          />

          <EmployeeInput
            label="Phone"
            placeholder="+380..."
            {...register("phone")}
            error={errors.phone?.message}
          />

          <EmployeeSelect
            label="Role"
            options={["ADMIN", "MANAGER", "WAITER", "CHEF"]}
            {...register("role")}
            error={errors.role?.message}
          />

          <EmployeeSelect
            label="Status"
            options={["ACTIVE", "INACTIVE", "VACATION"]}
            {...register("status")}
            error={errors.status?.message}
          />

          <EmployeeInput
            label="Password"
            type="password"
            placeholder="Enter password"
            {...register("password")}
            error={errors.password?.message}
          />

          <EmployeeInput
            label="Confirm Password"
            type="password"
            placeholder="Confirm password"
            {...register("confirmPassword")}
            error={errors.confirmPassword?.message}
          />
        </div>

        <div className="employee_form_buttons">
          <button
            type="button"
            className="employee_form_cancel"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button type="submit" className="employee_form_submit">
            Save Employee
          </button>
        </div>
      </form>
    );
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = updateForm;

  return (
    <form className="employee_form" onSubmit={handleSubmit(onUpdateSubmit)}>
      <div className="employee_form_inputs">
        <EmployeeInput
          label="First Name"
          placeholder="Enter first name"
          {...register("firstName")}
          error={errors.firstName?.message}
        />

        <EmployeeInput
          label="Last Name"
          placeholder="Enter last name"
          {...register("lastName")}
          error={errors.lastName?.message}
        />

        <EmployeeInput
          label="Email"
          type="email"
          placeholder="Enter email"
          {...register("email")}
          error={errors.email?.message}
        />

        <EmployeeInput
          label="Phone"
          placeholder="+380..."
          {...register("phone")}
          error={errors.phone?.message}
        />

        <EmployeeSelect
          label="Role"
          options={["ADMIN", "MANAGER", "WAITER", "CHEF"]}
          {...register("role")}
          error={errors.role?.message}
        />

        <EmployeeSelect
          label="Status"
          options={["ACTIVE", "INACTIVE", "VACATION"]}
          {...register("status")}
          error={errors.status?.message}
        />
      </div>

      <div className="employee_form_buttons">
        <button
          type="button"
          className="employee_form_cancel"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button type="submit" className="employee_form_submit">
          Update Employee
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;

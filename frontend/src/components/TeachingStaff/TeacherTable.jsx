import RoleTable from '../Shared/RoleTable';

export default function TeacherTable({ headings, rows, emptyMessage = 'No records found.' }) {
  return <RoleTable headings={headings} rows={rows} emptyMessage={emptyMessage} />;
}

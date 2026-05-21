const StudentTable = ({ users = [] }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-white/10 text-gray-400 text-sm">
            <th className="pb-4 font-medium">Talaba</th>
            <th className="pb-4 font-medium">Kurs</th>
            <th className="pb-4 font-medium">Amaliyot (Link)</th>
            <th className="pb-4 font-medium">Test Ball</th>
            <th className="pb-4 font-medium text-right">Holat</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {users.map((u, i) => (
            <tr key={i} className="hover:bg-white/5 transition-colors group">
              <td className="py-4 flex items-center gap-3">
                <img src={u.img} className="w-8 h-8 rounded-full" alt="" />
                <span className="font-medium">{u.fullname}</span>
              </td>
              <td className="py-4 text-gray-400">{u.course}</td>
              <td className="py-4">
                <a href={u.vercelLink} className="text-blue-400 hover:underline">Vercel Link</a>
              </td>
              <td className="py-4 font-bold text-emerald-400">{u.score}%</td>
              <td className="py-4 text-right">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs">Muvaffaqiyatli</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
// StudentTable kodingiz...

export default StudentTable; // SHU QATORNI QO'SHING
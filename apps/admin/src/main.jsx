// Cozystack UI package pinned and vendored under packages/ui (Apache-2.0).
import {useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router';
import {AppShell,Section,Button} from '@cozystack/ui';
import './admin.css';
const input='w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900';
function Admin(){
 useEffect(()=>{import('../../../web/app.mjs').catch(()=>{document.getElementById('result').textContent='Không khởi tạo được giao diện.'})},[]);
 return <AppShell sections={[]} tabs={[]} logoText="DBaaS"><div className="mx-auto max-w-5xl space-y-4 p-4 md:p-6">
  <div className="flex flex-wrap items-center gap-2"><h1 className="mr-auto text-xl font-semibold">Quản trị gói và đăng ký</h1><Button id="login" type="button" variant="primary">Đăng nhập</Button><Button id="logout" type="button" variant="outline">Kết thúc phiên</Button></div>
  <Section title="Phiên bản gói"><div className="space-y-3"><div className="flex flex-wrap gap-2"><Button id="refresh-packages" type="button" variant="outline" disabled>Tải danh sách gói</Button><Button id="read-package" type="button" variant="outline" disabled>Đọc phiên bản theo mã</Button></div><label className="block">Mã gói<input id="code" className={input} placeholder="basic@1" autoComplete="off" /></label><label className="block">Profile đã có<input id="profile" className={input} placeholder="postgresql-dev@1" autoComplete="off" /></label><label className="block">Digest profile<input id="digest" className={input} autoComplete="off" /></label><label className="block">Điều khoản<textarea id="terms" className={input} /></label><label className="block">Số database tối đa<input id="limit" className={input} type="number" min="1" max="2147483647" /></label><Button id="publish" type="button" variant="primary" disabled>Công bố phiên bản</Button></div></Section>
  <Section title="Đăng ký trong phạm vi được duyệt"><div className="space-y-3"><label className="block">Project<select id="project" className={input} defaultValue=""><option value="">Đăng nhập để chọn project</option></select></label><label className="block">Đăng ký<select id="registration" className={input} defaultValue=""><option value="">Chọn đăng ký</option></select></label><div className="flex flex-wrap gap-2"><Button id="approve" type="button" variant="primary" disabled>Xác nhận</Button><Button id="reject" type="button" variant="outline" disabled>Từ chối</Button></div></div></Section>
  <Section title="Kết quả"><pre id="result" role="status" className="whitespace-pre-wrap break-all text-sm" /></Section>
 </div></AppShell>;
}
createRoot(document.getElementById('root')).render(<BrowserRouter basename={location.pathname}><Admin /></BrowserRouter>);

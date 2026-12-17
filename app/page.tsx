import Dashboard from './dashboard';
import type {Access} from './account-shell';

export const dynamic='force-dynamic';

const previewAccess:Access={
  user:{name:'Preview',id:'preview-user'},
  space:'preview-space',
  role:'viewer',
  owner:false,
  rooms:[{id:'preview-space',name:'ARAH Preview',role:'viewer'}],
  members:[],
  activity:[],
  trash:[],
};

export default function Home(){
  return <Dashboard access={previewAccess} refreshAccess={async()=>previewAccess} switchSpace={()=>{}} initialDemo/>;
}

import { Navigate, Outlet } from "react-router"
import { useSigninCheck } from "reactfire"

const AdminLayout = () => {

  const {status,data: signInCheckResult, hasEmitted} =useSigninCheck();


  //mostrar loading mientras se verifica el estado de inicio de session
  if(status == "loading" || !hasEmitted){
    return <div>Loading....</div>
  }

  //redirigir si el usuario no esta autenticado
  if(status === "success" && !signInCheckResult.signedIn){
    return <Navigate to="/auth/login" replace />
  }


  return (
    <div>
      <Outlet/>
    </div>
  )
}
export default AdminLayout
import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import ProductDetail from "./Page/ProductDetail";
import Student from "./Page/Student";
import StudentSearch from "./Page/StudentSearch";
import StudentResult from "./Page/StudentResult";
import Login from "./Page/Login";
import Account from "./Page/Account";
import PrivateRouter from "./Page/PrivateRouter";
import Login6 from "./Page/Login6";
import Account6 from "./Page/Account6";
import PrivateRouter6 from "./Page/PrivateRouter6";
import Teams from "./Page/Teams";
import TeamsIndex from "./Page/TeamsIndex";
import Team from "./Page/Team";
const LazyLoadComp = lazy(() => import("./Page/LazyLoadComp"));
function App() {
  return (
    <Routes>
      {/* ================== Bài 1 ================== */}
      <Route path="/product/:id" element={<ProductDetail />} />
      {/* ================== Bài 2 ================== */}
      <Route path="/student/:name" element={<Student />} />
      {/* ================== Bài 3 ================== */}
      <Route path="/student" element={<StudentSearch />} />
      {/* ================== Bài 4 ================== */}
      <Route path="/student-result" element={<StudentResult />} />
      {/* ================== Bài 5 ================== */}
      <Route path="/login" element={<Login />} />
      <Route path="/account"element={<PrivateRouter><Account /></PrivateRouter>}/>
      {/* ================== Bài 6 ================== */}
      <Route path="/login6" element={<Login6 />} />
      <Route path="/account6"element={<PrivateRouter6><Account6 /></PrivateRouter6>}/>
      {/* ================== Bài 7 ================== */}
      <Route path="/teams" element={<Teams />}>
        <Route index element={<TeamsIndex />} />
        <Route path=":teamId" element={<Team />} />
      </Route>
      {/* ================== Bài 8 (Lazy Loading) ================== */}
      <Route path="/lazy"element={<LazyLoadComp />}/></Routes>
  );
}

export default App;

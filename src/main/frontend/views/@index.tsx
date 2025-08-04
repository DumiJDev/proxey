import {useEffect} from "react";
import {useNavigate} from "react-router";


export default function Main() {

  const router = useNavigate()

  useEffect(() => {
    router('/app')
  })

  return <h1>Main</h1>;
}
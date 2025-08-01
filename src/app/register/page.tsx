    "use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const router = useRouter()

  const handleRegister = async () => {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name }),
    })

    if (res.ok) router.push("/login")
    else alert("Registrasi gagal.")
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-full max-w-sm space-y-4">
        <h1 className="text-xl font-bold">Register</h1>
        <input
          placeholder="Nama"
          className="border p-2 w-full"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Email"
          className="border p-2 w-full"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2"
          onClick={handleRegister}
        >
          Register
        </button>
      </div>
    </div>
  )
}

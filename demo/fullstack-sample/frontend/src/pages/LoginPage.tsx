import { LoginForm } from '../components/LoginForm'

export function LoginPage() {
  return (
    <div className="orbit-login">
      <section>
        <h1>Orbit</h1>
        <p>把零散的实验记录汇总成可复现的运行。</p>
      </section>
      <LoginForm />
    </div>
  )
}

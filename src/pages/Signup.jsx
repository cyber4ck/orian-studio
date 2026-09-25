import AuthShell from '../components/AuthShell.jsx'
import RegisterForm from '../components/RegisterForm.jsx'

export default function Signup() {
  return (
    <AuthShell eyebrow="SIGN UP" title="Spin up your machine." subtitle="A full Linux dev environment, in your browser.">
      <RegisterForm />
    </AuthShell>
  )
}

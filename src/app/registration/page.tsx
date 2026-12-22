import RegistrationHero from "@/features/registration/components/RegistrationHero";
import RegistrationCourses from "@/features/registration/components/RegistrationCourses";
import RegistrationBenefits from "@/features/registration/components/RegistrationBenefits";
import RegistrationProcess from "@/features/registration/components/RegistrationProcess";
import RegistrationForm from "@/features/registration/components/RegistrationForm";


export default function RegistrationPage() {
  return (
    <main>
      <RegistrationHero />
      <RegistrationCourses />
      <RegistrationProcess />

      <RegistrationBenefits />

      <RegistrationForm />


    </main>
  );
}
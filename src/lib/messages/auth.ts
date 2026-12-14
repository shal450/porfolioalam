import type { Messages } from "../i18n";

/** Textes des formulaires d'authentification (connexion, inscription, réinitialisation). */
export const authMessages: Messages = {
  "auth.loginTitle": { fr: "Connexion", en: "Sign in" },
  "auth.registerTitle": { fr: "Créer un compte", en: "Create an account" },
  "auth.resetTitle": { fr: "Mot de passe oublié", en: "Forgot password" },
  "auth.loginDesc": {
    fr: "Connecte-toi à ton espace personnel.",
    en: "Sign in to your personal space.",
  },
  "auth.registerDesc": {
    fr: "Crée ton espace personnel avec ton adresse e-mail.",
    en: "Create your personal space with your email address.",
  },
  "auth.resetDesc": {
    fr: "Saisis ton adresse e-mail pour recevoir un lien de réinitialisation.",
    en: "Enter your email address to receive a reset link.",
  },
  "auth.space": { fr: "Espace personnel", en: "Personal space" },
  "auth.connectedAs": { fr: "Connecté en tant que {email}.", en: "Signed in as {email}." },
  "auth.openDashboard": { fr: "Ouvrir le tableau de bord", en: "Open the dashboard" },
  "auth.logout": { fr: "Se déconnecter", en: "Sign out" },
  "auth.loggingOut": { fr: "Déconnexion…", en: "Signing out…" },
  "auth.backHome": { fr: "Retour à l’accueil", en: "Back to home" },
  "auth.emailLabel": { fr: "Adresse e-mail", en: "Email address" },
  "auth.passwordLabel": { fr: "Mot de passe", en: "Password" },
  "auth.confirmLabel": { fr: "Confirmer le mot de passe", en: "Confirm password" },
  "auth.passwordPlaceholderRegister": {
    fr: "8 caractères minimum",
    en: "8 characters minimum",
  },
  "auth.passwordPlaceholder": { fr: "Ton mot de passe", en: "Your password" },
  "auth.confirmPlaceholder": { fr: "Confirme ton mot de passe", en: "Confirm your password" },
  "auth.emailPlaceholder": { fr: "nom@exemple.com", en: "name@example.com" },
  "auth.wait": { fr: "Patiente…", en: "Please wait…" },
  "auth.submitLogin": { fr: "Se connecter", en: "Sign in" },
  "auth.submitRegister": { fr: "Créer mon compte", en: "Create my account" },
  "auth.submitReset": { fr: "Envoyer le lien", en: "Send the link" },
  "auth.forgot": { fr: "Mot de passe oublié ?", en: "Forgot your password?" },
  "auth.noAccount": { fr: "Pas encore de compte ?", en: "Don’t have an account yet?" },
  "auth.createAccount": { fr: "Créer un compte", en: "Create an account" },
  "auth.hasAccount": { fr: "Déjà un compte ?", en: "Already have an account?" },
  "auth.backToLogin": { fr: "Retour à la connexion", en: "Back to sign in" },
  "auth.accountOptions": { fr: "Options du compte", en: "Account options" },
  "auth.errorServer": {
    fr: "Impossible de joindre le serveur. Vérifie ta connexion.",
    en: "Unable to reach the server. Check your connection.",
  },
  "auth.errorInvalid": {
    fr: "Le serveur a renvoyé une réponse invalide.",
    en: "The server returned an invalid response.",
  },
  "auth.errorRequest": {
    fr: "La demande n’a pas abouti. Réessaie.",
    en: "The request failed. Please try again.",
  },
  "auth.errorPassword": {
    fr: "Les mots de passe ne correspondent pas.",
    en: "The passwords do not match.",
  },
  "auth.noticeReset": {
    fr: "Vérifie ta boîte e-mail pour les prochaines étapes.",
    en: "Check your inbox for the next steps.",
  },
  "auth.noticeRegistered": { fr: "Ton compte a été créé.", en: "Your account has been created." },
  "auth.noticeLogin": { fr: "Connexion réussie.", en: "Signed in successfully." },
  "auth.noticeLogout": { fr: "Tu es déconnecté.", en: "You are signed out." },
};

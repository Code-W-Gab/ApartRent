interface props {
  fullName: string
}

export function getInitials({fullName}: props){
  const parts = fullName.trim().split(/\s+/);
  
  if (parts.length === 0 || !parts[0]) return "";
  if (parts.length === 1) return parts[0][0].toUpperCase();

  const firstInitial = parts[0][0];
  const lastInitial = parts[parts.length - 1][0];

  return (firstInitial + lastInitial).toUpperCase();
}
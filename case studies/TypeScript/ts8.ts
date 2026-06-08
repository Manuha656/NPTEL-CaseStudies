type Profile = {
  username: string;
  bio: string | null;
  avatarUrl?: string;
};

const p1: Profile = {
  username: "manuha",
  bio: null
};

const p2: Profile = {
  username: "alex",
  bio: "Frontend Developer",
  avatarUrl: "https://avatar.png"
};

function showProfile(p: Profile): void {
  const bioText = p.bio ?? "No bio available";
  const avatar = p.avatarUrl ?? "default-avatar.png";

  console.log(`Username: ${p.username}`);
  console.log(`Bio: ${bioText}`);
  console.log(`Avatar: ${avatar}`);
}

showProfile(p1);
showProfile(p2);

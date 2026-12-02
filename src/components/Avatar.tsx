type AvatarProps = {
  className?: string;
};

export const Avatar = ({ className = "" }: AvatarProps) => (
  <img
    src="/img/avatar.jpg"
    alt="Gianna Russo"
    width={112}
    height={112}
    className={`flex-none rounded-full object-cover ${className}`}
  />
);

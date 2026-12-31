import Link from "next/link";

// Base props
interface BaseProps {
  loading?: boolean;
}

// Desktop-specific props
interface DesktopProps extends BaseProps {
  type: "desktop";
}

// Mobile-specific props
interface MobileProps extends BaseProps {
  type: "mobile";
  active: number | null;
  id: number;
}

// Combined type
type Props = DesktopProps | MobileProps;

const MenuChildren = (
  props: Props & { children?: Array<{ name: string; href: string }> },
) => {
  const { children, loading = false } = props;
  if (!children) return null;

  const DesktopChildren = (
    <ul className="absolute top-12 right-0 z-50 hidden w-full flex-wrap gap-1.5 rounded-2xl border border-base-300/70 bg-base-100/95 p-2.5 shadow-xl shadow-base-content/10 backdrop-blur-xl backdrop-saturate-150 group-hover:flex group-focus-within:flex">
      {loading ? (
        <>
          <div className="skeleton h-8 w-20"></div>
          <div className="skeleton h-8 w-20"></div>
          <div className="skeleton h-8 w-20"></div>
          <div className="skeleton h-8 w-20"></div>
        </>
      ) : (
        children.map((nav) => (
          <li key={nav.name}>
            <Link
              href={nav.href}
              title={nav.name}
              className="rounded-lg px-3 py-1.5 text-sm text-base-content/80 transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {nav.name}
            </Link>
          </li>
        ))
      )}
    </ul>
  );

  const MobileChildren = (
    <ul
      className={`grid grid-cols-2 gap-4 mt-2 transition-all duration-300 ease-in-out overflow-hidden 
               ${props.type === "mobile" && props.active === props.id ? "max-h-screen" : "max-h-0"}`}
    >
      {children.map((nav) => (
        <li
          key={nav.name}
          className="rounded-xl border border-base-300 text-sm transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
        >
          <Link
            href={nav.href}
            title={nav.name}
            className="block rounded-xl p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {nav.name}
          </Link>
        </li>
      ))}
    </ul>
  );
  return props.type === "desktop" ? DesktopChildren : MobileChildren;
};

export default MenuChildren;

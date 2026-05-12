const AuthLayout = ({ children }: React.PropsWithChildren) => {
  return   <div className="min-h-screen bg-[#060608] flex items-center justify-center px-4 py-12">

      {/* Dot grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "500px",
          height: "280px",
          background:
            "radial-gradient(ellipse, rgba(0,212,168,0.06) 0%, transparent 70%)",
        }}
      />{children}</div>;
};

export default AuthLayout;

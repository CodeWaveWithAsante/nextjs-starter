import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface OtpEmailProps {
  appName: string;
  otp: string;
}

export default function OtpEmail({ appName, otp }: OtpEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Your {appName} verification code: {otp}</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Heading style={styles.heading}>Your verification code</Heading>
          <Text style={styles.text}>
            Use the code below to finish signing in to {appName}. It expires in
            5 minutes.
          </Text>
          <Section style={styles.codeBox}>
            <Text style={styles.code}>{otp}</Text>
          </Section>
          <Text style={styles.muted}>
            If you didn&apos;t try to sign in, you can ignore this email.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const styles = {
  body: {
    backgroundColor: "#f6f6f6",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  container: {
    backgroundColor: "#ffffff",
    padding: "40px",
    margin: "40px auto",
    maxWidth: "560px",
    borderRadius: "8px",
  },
  heading: { fontSize: "24px", fontWeight: 600, color: "#111111" },
  text: { fontSize: "16px", color: "#333333", lineHeight: "24px" },
  codeBox: {
    backgroundColor: "#f1f5f9",
    borderRadius: "8px",
    padding: "20px",
    margin: "24px 0",
    textAlign: "center" as const,
  },
  code: {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "32px",
    letterSpacing: "8px",
    fontWeight: 700,
    color: "#111111",
    margin: 0,
  },
  muted: { fontSize: "14px", color: "#666666", marginTop: "24px" },
};

import {
  AppBar,
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import {
  ArrowRight,
  Blocks,
  Compass,
  Eraser,
  Gauge,
  GitBranchPlus,
  Hand,
  Layers3,
  MonitorPlay,
  MousePointer2,
  PencilLine,
  Sparkles,
  StickyNote,
  Type,
  UsersRound,
} from "lucide-react";
import styles from "./page.module.css";

const toolset = [
  { icon: MousePointer2, title: "Select tool", text: "Move, resize, and organize shapes on the canvas." },
  { icon: Hand, title: "Pan tool", text: "Navigate large boards with smooth drag and zoom controls." },
  { icon: PencilLine, title: "Draw tool", text: "Freehand sketching with point-based strokes." },
  { icon: Eraser, title: "Delete flow", text: "Remove selected items fast with keyboard and panel actions." },
  { icon: Type, title: "Text tool", text: "Add editable labels and notes to your diagrams." },
  { icon: StickyNote, title: "Shape system", text: "Rectangles, ellipses, and arrows for whiteboard workflows." },
];

const pillars = [
  {
    title: "Custom editor ownership",
    text: "No paid SDK lock-in. The whiteboard route is ours and can be extended on our terms.",
  },
  {
    title: "Production-minded structure",
    text: "Separated marketing and editor routes, persisted state, and maintainable React components.",
  },
  {
    title: "Real interaction model",
    text: "The /draw page includes working tools, selection, drag, undo/redo, and zoom.",
  },
];

const featureCards = [
  {
    icon: Layers3,
    title: "Working whiteboard route",
    text: "A dedicated draw page keeps the home page intact while giving us a full-screen editor experience.",
  },
  {
    icon: Gauge,
    title: "Responsive canvas UX",
    text: "Toolbar, inspector, and board layout scale down cleanly for smaller screens.",
  },
  {
    icon: GitBranchPlus,
    title: "Ready to extend",
    text: "The editor code is organized so we can add resize handles, multiplayer, and export next.",
  },
  {
    icon: MonitorPlay,
    title: "Closer to the real feel",
    text: "The visual language stays inspired by modern whiteboard tools while remaining our own implementation.",
  },
];

export default function Home() {
  return (
    <Box className={styles.page}>
      <AppBar position="sticky" color="transparent" elevation={0} className={styles.header}>
        <Container maxWidth="xl">
          <Toolbar disableGutters className={styles.headerInner}>
            <a className={styles.brand} href="#top" aria-label="SketchFlow home">
              <span className={styles.brandMark}>t</span>
              <span>SketchFlow</span>
            </a>

            <Stack component="nav" direction="row" className={styles.nav}>
              <a href="#features">Features</a>
              <a href="#kits">Why this build</a>
              <a href="#benefits">Benefits</a>
            </Stack>

            <Button
              href="/draw"
              variant="contained"
              color="primary"
              endIcon={<ArrowRight size={18} />}
              className={styles.headerButton}
            >
              Open draw page
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      <main id="top">
        <Box component="section" className={styles.heroSection}>
          <Container maxWidth="xl">
            <div className={styles.heroGrid}>
              <Stack className={styles.heroCopy}>
                <Chip
                  icon={<Sparkles size={16} />}
                  label="very good free whiteboard"
                  className={`${styles.heroChip} ${styles.reveal}`}
                />

                <Typography component="p" className={`${styles.heroEyebrow} ${styles.reveal} ${styles.delay1}`}>
                  Custom-built whiteboard and marketing site
                </Typography>

                <Typography component="h1" className={`${styles.heroTitle} ${styles.reveal} ${styles.delay2}`}>
                  Sketch, diagram, and ship ideas on an infinite canvas.
                </Typography>

                <Typography className={`${styles.heroText} ${styles.reveal} ${styles.delay3}`}>
                  The landing page stays here on <strong>/</strong>. The editor
                  now lives on <strong>/draw</strong> so we can keep the site
                  flow clean and build the whiteboard as its own product surface.
                </Typography>

                <Stack 
                  direction={{ xs: "column", sm: "row" }} 
                  spacing={2} 
                  className={`${styles.heroActions} ${styles.reveal} ${styles.delay4}`}
                >
                  <Button
                    href="/draw"
                    variant="contained"
                    color="primary"
                    size="large"
                    endIcon={<ArrowRight size={18} />}
                    className={styles.heroPrimaryButton}
                  >
                    Launch draw page
                  </Button>
                  <Button
                    href="#features"
                    variant="outlined"
                    color="inherit"
                    size="large"
                    className={styles.heroSecondaryButton}
                  >
                    Explore features
                  </Button>
                </Stack>

                <Stack className={styles.companyRow}>
                  <Typography component="span" className={styles.companyIntro}>
                    Built with Next.js, MUI, Lucide, and custom editor logic.
                  </Typography>
                  <Box className={styles.companyPills}>
                    <strong>Home page preserved</strong>
                    <strong>Editor isolated</strong>
                    <strong>Core tools working</strong>
                    <strong>Ready to extend</strong>
                  </Box>
                </Stack>
              </Stack>

              <div className={styles.heroCanvasWrap}>
                <div className={styles.canvasGlow} />
                <Paper elevation={0} className={styles.canvasCard}>
                  <div className={styles.canvasToolbar}>
                    <span className={styles.toolbarDot} />
                    <span className={styles.toolbarDot} />
                    <span className={styles.toolbarDot} />
                    <div className={styles.toolbarTools}>
                      <span>select</span>
                      <span>draw</span>
                      <span>text</span>
                      <span>arrow</span>
                    </div>
                  </div>

                  <div className={styles.canvasBoard}>
                    <div className={`${styles.boardCard} ${styles.boardCardPrimary}`}>
                      <span>Route split</span>
                      <strong>Marketing page</strong>
                    </div>
                    <div className={`${styles.boardCard} ${styles.boardCardYellow}`}>
                      <span>Custom editor</span>
                      <strong>Working tools</strong>
                    </div>
                    <div className={`${styles.boardCard} ${styles.boardCardBlue}`}>
                      <span>Next step</span>
                      <strong>Production features</strong>
                    </div>
                    <div className={styles.boardLineOne} />
                    <div className={styles.boardLineTwo} />
                    <div className={styles.cursorA}>A</div>
                    <div className={styles.cursorB}>B</div>
                  </div>

                  <div className={styles.canvasFooter}>
                    <span>Custom whiteboard</span>
                    <span>Core interactions</span>
                    <span>Local persistence</span>
                  </div>
                </Paper>
              </div>
            </div>
          </Container>
        </Box>

        <Box component="section" id="features" className={styles.section}>
          <Container maxWidth="xl">
            <Stack className={styles.sectionIntro}>
              <Typography component="p" className={styles.sectionEyebrow}>
                Whiteboard capabilities
              </Typography>
              <Typography component="h2" className={styles.sectionTitle}>
                Core tools built into our own editor
              </Typography>
              <Typography className={styles.sectionText}>
                We are no longer treating the canvas as a static screenshot. The
                draw route now uses a real interaction model we control.
              </Typography>
            </Stack>

            <div className={styles.toolGrid}>
              {toolset.map(({ icon: Icon, title, text }) => (
                <Paper key={title} elevation={0} className={styles.toolCard}>
                  <div className={styles.toolIcon}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </Paper>
              ))}
            </div>
          </Container>
        </Box>

        <Box component="section" className={styles.featureStrip}>
          <Container maxWidth="xl">
            <Paper elevation={0} className={styles.featurePanel}>
              <Paper elevation={0} className={styles.featureVisual}>
                <div className={styles.visualTop}>
                  <span />
                  <span />
                  <span />
                </div>
                <div className={styles.visualCanvas}>
                  <div className={styles.visualSidebar}>
                    <span>Shapes</span>
                    <span>Colors</span>
                    <span>History</span>
                  </div>
                  <div className={styles.visualContent}>
                    <div className={styles.visualSticky} />
                    <div className={styles.visualStickyAlt} />
                    <div className={styles.visualTextBlock} />
                    <div className={styles.visualArc} />
                  </div>
                </div>
              </Paper>

              <div className={styles.featureList}>
                {featureCards.map(({ icon: Icon, title, text }) => (
                  <Box key={title} className={styles.featureListItem}>
                    <div className={styles.featureListIcon}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </Box>
                ))}
              </div>
            </Paper>
          </Container>
        </Box>

        <Box component="section" id="kits" className={styles.section}>
          <Container maxWidth="xl">
            <Stack className={styles.sectionIntro}>
              <Typography component="p" className={styles.sectionEyebrow}>
                Why this route split
              </Typography>
              <Typography component="h2" className={styles.sectionTitle}>
                Keep the homepage, add the editor
              </Typography>
            </Stack>

            <div className={styles.kitGrid}>
              <Paper elevation={0} className={styles.kitCard}>
                <Compass size={20} />
                <h3>Clear product structure</h3>
                <p>The landing experience and the working editor no longer fight for the same route.</p>
              </Paper>
              <Paper elevation={0} className={styles.kitCard}>
                <UsersRound size={20} />
                <h3>Future collaboration path</h3>
                <p>The editor is ready for room syncing and shared presence in a later step.</p>
              </Paper>
              <Paper elevation={0} className={styles.kitCard}>
                <Blocks size={20} />
                <h3>Full ownership</h3>
                <p>We can shape the UI, behavior, and storage model without SDK constraints.</p>
              </Paper>
            </div>
          </Container>
        </Box>

        <Box component="section" id="benefits" className={styles.benefitSection}>
          <Container maxWidth="xl">
            <Stack className={styles.sectionIntro}>
              <Typography component="p" className={styles.sectionEyebrow}>
                Production direction
              </Typography>
              <Typography component="h2" className={styles.sectionTitle}>
                A stronger base than a visual mock
              </Typography>
            </Stack>

            <div className={styles.benefitGrid}>
              {pillars.map((item) => (
                <Paper key={item.title} elevation={0} className={styles.benefitCard}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Paper>
              ))}
            </div>
          </Container>
        </Box>

        <Box component="section" className={styles.ctaSection}>
          <Container maxWidth="lg">
            <Paper elevation={0} className={styles.ctaPanel}>
              <Typography component="h2" className={styles.ctaTitle}>
                Open the working editor on the draw page.
              </Typography>
              <Typography className={styles.ctaText}>
                The homepage stays focused on the product story, while the draw
                route handles the actual whiteboard experience.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  href="/draw"
                  variant="contained"
                  color="primary"
                  size="large"
                  className={styles.ctaPrimaryButton}
                >
                  Go to /draw
                </Button>
                <Button
                  href="#top"
                  variant="outlined"
                  color="inherit"
                  size="large"
                  className={styles.ctaSecondaryButton}
                >
                  Back to top
                </Button>
              </Stack>
            </Paper>
          </Container>
        </Box>
      </main>
    </Box>
  );
}

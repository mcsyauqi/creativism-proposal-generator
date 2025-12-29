'use client';

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
} from '@react-pdf/renderer';
import { ProposalData } from '@/lib/types';
import { companyInfo, packages, seoMethodology, timeline, termsAndConditions, industries, goals } from '@/lib/constants';

// Register fonts
Font.register({
  family: 'Helvetica',
  fonts: [
    { src: 'https://fonts.cdnfonts.com/s/29136/Helvetica.woff', fontWeight: 'normal' },
    { src: 'https://fonts.cdnfonts.com/s/29136/Helvetica-Bold.woff', fontWeight: 'bold' },
  ],
});

const colors = {
  primary: '#2982BA',
  gold: '#FFAD00',
  dark: '#1f2937',
  gray: '#6b7280',
  lightGray: '#f3f4f6',
  white: '#ffffff',
};

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 11,
    paddingTop: 50,
    paddingBottom: 65,
    paddingHorizontal: 50,
    backgroundColor: colors.white,
  },
  coverPage: {
    fontFamily: 'Helvetica',
    backgroundColor: colors.white,
    padding: 0,
  },
  coverContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 50,
  },
  logo: {
    width: 200,
    height: 'auto',
    marginBottom: 40,
  },
  coverTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
    textAlign: 'center',
  },
  coverSubtitle: {
    fontSize: 18,
    color: colors.gray,
    marginBottom: 60,
    textAlign: 'center',
  },
  coverClientName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 20,
    textAlign: 'center',
  },
  coverDate: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 40,
    textAlign: 'center',
  },
  confidential: {
    fontSize: 10,
    color: colors.gray,
    textAlign: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    paddingBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  headerLogo: {
    width: 120,
    height: 'auto',
  },
  headerText: {
    fontSize: 10,
    color: colors.gray,
    textAlign: 'right',
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 12,
    marginTop: 20,
  },
  subsectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
    marginTop: 15,
  },
  paragraph: {
    fontSize: 11,
    lineHeight: 1.6,
    color: colors.dark,
    marginBottom: 10,
    textAlign: 'justify',
  },
  tocItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  tocText: {
    fontSize: 12,
    color: colors.dark,
  },
  tocPage: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
    padding: 20,
    backgroundColor: colors.lightGray,
    borderRadius: 8,
  },
  statBox: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 10,
    color: colors.gray,
    marginTop: 4,
  },
  featureList: {
    marginLeft: 15,
    marginTop: 8,
  },
  featureItem: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  bullet: {
    width: 6,
    height: 6,
    backgroundColor: colors.gold,
    borderRadius: 3,
    marginRight: 10,
    marginTop: 4,
  },
  featureText: {
    fontSize: 11,
    color: colors.dark,
    flex: 1,
  },
  packageBox: {
    padding: 20,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: 8,
    backgroundColor: colors.white,
  },
  packageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  packageName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.dark,
  },
  packagePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  packageDuration: {
    fontSize: 10,
    color: colors.gray,
    marginTop: 2,
  },
  methodologyBox: {
    padding: 15,
    marginBottom: 12,
    backgroundColor: colors.lightGray,
    borderRadius: 6,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  methodologyPhase: {
    fontSize: 10,
    color: colors.primary,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  methodologyTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 6,
  },
  methodologyDesc: {
    fontSize: 10,
    color: colors.gray,
    lineHeight: 1.5,
  },
  timelineBox: {
    marginBottom: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
  },
  timelinePeriod: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.gold,
    marginBottom: 4,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 10,
  },
  termsSection: {
    marginBottom: 15,
  },
  termsTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 6,
  },
  termsItem: {
    fontSize: 10,
    color: colors.gray,
    marginBottom: 4,
    paddingLeft: 10,
  },
  contactBox: {
    padding: 20,
    backgroundColor: colors.primary,
    borderRadius: 8,
    marginTop: 20,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 15,
  },
  contactItem: {
    fontSize: 11,
    color: colors.white,
    marginBottom: 6,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 50,
    right: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  footerText: {
    fontSize: 8,
    color: colors.gray,
  },
  pageNumber: {
    fontSize: 10,
    color: colors.primary,
    fontWeight: 'bold',
  },
  highlightBox: {
    backgroundColor: colors.lightGray,
    padding: 15,
    borderRadius: 6,
    marginVertical: 10,
  },
  nextStepsBox: {
    padding: 15,
    marginBottom: 10,
    backgroundColor: colors.lightGray,
    borderRadius: 8,
  },
  stepNumber: {
    width: 24,
    height: 24,
    backgroundColor: colors.primary,
    borderRadius: 12,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  paymentBox: {
    padding: 15,
    backgroundColor: colors.lightGray,
    borderRadius: 8,
    marginTop: 15,
  },
  bankInfo: {
    fontSize: 11,
    color: colors.dark,
    marginBottom: 4,
  },
});

interface PDFDocumentProps {
  data: ProposalData;
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export default function PDFDocument({ data }: PDFDocumentProps) {
  const { clientInfo, generatedContent } = data;
  const selectedPackage = packages[clientInfo.selectedPackage];
  const industryLabel = industries.find(i => i.value === clientInfo.industry)?.label || clientInfo.industry;
  const goalsLabels = clientInfo.goals.map(g => goals.find(gl => gl.value === g)?.label || g);

  const PageHeader = () => (
    <View style={styles.header}>
      <Image
        src={companyInfo.logoUrl}
        style={styles.headerLogo}
      />
      <View>
        <Text style={styles.headerText}>{companyInfo.name}</Text>
        <Text style={styles.headerText}>{companyInfo.tagline}</Text>
      </View>
    </View>
  );

  const PageFooter = ({ pageNum }: { pageNum: number }) => (
    <View style={styles.footer} fixed>
      <Text style={styles.footerText}>
        Confidential - Prepared for {clientInfo.companyName}
      </Text>
      <Text style={styles.pageNumber}>{pageNum}</Text>
    </View>
  );

  return (
    <Document>
      {/* Cover Page */}
      <Page size="A4" style={styles.coverPage}>
        <View style={styles.coverContainer}>
          <Image src={companyInfo.logoUrl} style={styles.logo} />
          <Text style={styles.coverTitle}>PROPOSAL SEO</Text>
          <Text style={styles.coverSubtitle}>Search Engine Optimization Services</Text>
          <Text style={styles.coverClientName}>{clientInfo.companyName}</Text>
          <Text style={styles.coverDate}>{formatDate(clientInfo.proposalDate)}</Text>
          <View style={styles.confidential}>
            <Text>CONFIDENTIAL</Text>
            <Text>This proposal is intended solely for {clientInfo.companyName}</Text>
          </View>
        </View>
      </Page>

      {/* Table of Contents */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Daftar Isi</Text>

        {[
          { title: 'Executive Summary', page: '3-4' },
          { title: 'Tentang Creativism', page: '5' },
          { title: 'Analisis & Peluang SEO', page: '6-7' },
          { title: 'Strategi & Metodologi', page: '8-9' },
          { title: 'Timeline Implementasi', page: '10' },
          { title: 'Investment & Pricing', page: '11' },
          { title: 'Syarat & Ketentuan', page: '12' },
          { title: 'Next Steps', page: '13' },
        ].map((item, i) => (
          <View key={i} style={styles.tocItem}>
            <Text style={styles.tocText}>{item.title}</Text>
            <Text style={styles.tocPage}>{item.page}</Text>
          </View>
        ))}
        <PageFooter pageNum={2} />
      </Page>

      {/* Executive Summary */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Executive Summary</Text>

        <View style={styles.highlightBox}>
          <Text style={{ fontSize: 12, fontWeight: 'bold', color: colors.dark, marginBottom: 8 }}>
            Prepared for: {clientInfo.companyName}
          </Text>
          <Text style={{ fontSize: 10, color: colors.gray }}>
            Industry: {industryLabel} | Package: {selectedPackage.name}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Pendahuluan</Text>
        <Text style={styles.paragraph}>{generatedContent.executiveSummary}</Text>

        <Text style={styles.sectionTitle}>Objectives</Text>
        <View style={styles.featureList}>
          {goalsLabels.map((goal, i) => (
            <View key={i} style={styles.featureItem}>
              <View style={styles.bullet} />
              <Text style={styles.featureText}>{goal}</Text>
            </View>
          ))}
        </View>

        {clientInfo.website && (
          <>
            <Text style={styles.sectionTitle}>Current Website</Text>
            <Text style={styles.paragraph}>
              Website yang akan dioptimasi: {clientInfo.website}
            </Text>
          </>
        )}

        <PageFooter pageNum={3} />
      </Page>

      {/* Executive Summary continued */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Executive Summary (Lanjutan)</Text>

        <Text style={styles.sectionTitle}>Strategi yang Direkomendasikan</Text>
        <Text style={styles.paragraph}>{generatedContent.customStrategy}</Text>

        <Text style={styles.sectionTitle}>Expected Outcomes</Text>
        <View style={styles.featureList}>
          {[
            'Peningkatan visibility website di mesin pencari Google',
            'Pertumbuhan organic traffic yang berkelanjutan',
            'Peningkatan quality leads dan conversion rate',
            'Brand authority yang lebih kuat di industri',
            'ROI positif dalam jangka menengah-panjang',
          ].map((item, i) => (
            <View key={i} style={styles.featureItem}>
              <View style={styles.bullet} />
              <Text style={styles.featureText}>{item}</Text>
            </View>
          ))}
        </View>

        <PageFooter pageNum={4} />
      </Page>

      {/* About Creativism */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Tentang Creativism</Text>

        <Text style={styles.paragraph}>
          {companyInfo.name} adalah agency digital marketing terkemuka yang berdiri sejak tahun {companyInfo.established}.
          Dengan tagline &quot;{companyInfo.tagline}&quot;, kami telah membantu ratusan bisnis Indonesia berkembang melalui strategi digital yang efektif.
        </Text>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{companyInfo.clients}</Text>
            <Text style={styles.statLabel}>Klien</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{companyInfo.projects}</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{companyInfo.rating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Mengapa Memilih Creativism?</Text>
        <Text style={styles.paragraph}>{generatedContent.whyCreativism}</Text>

        <Text style={styles.subsectionTitle}>Keunggulan Kami</Text>
        <View style={styles.featureList}>
          {[
            'Tim SEO berpengalaman dengan track record proven',
            'Strategi customized sesuai kebutuhan bisnis',
            'Reporting transparan dan komunikasi aktif',
            'Menggunakan tools dan teknik SEO terbaru',
            'Fokus pada hasil dan ROI yang terukur',
          ].map((item, i) => (
            <View key={i} style={styles.featureItem}>
              <View style={styles.bullet} />
              <Text style={styles.featureText}>{item}</Text>
            </View>
          ))}
        </View>

        <PageFooter pageNum={5} />
      </Page>

      {/* Industry Analysis */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Analisis & Peluang SEO</Text>

        <Text style={styles.sectionTitle}>Analisis Industri {industryLabel}</Text>
        <Text style={styles.paragraph}>{generatedContent.industryAnalysis}</Text>

        <Text style={styles.sectionTitle}>Peluang untuk {clientInfo.companyName}</Text>
        <View style={styles.featureList}>
          {[
            'Dominasi keyword-keyword strategis di industri Anda',
            'Meningkatkan brand authority melalui content marketing',
            'Menjangkau target audience yang tepat dengan organic search',
            'Mengalahkan kompetitor dalam search rankings',
            'Membangun sustainable traffic source tanpa biaya iklan berlebihan',
          ].map((item, i) => (
            <View key={i} style={styles.featureItem}>
              <View style={styles.bullet} />
              <Text style={styles.featureText}>{item}</Text>
            </View>
          ))}
        </View>

        <PageFooter pageNum={6} />
      </Page>

      {/* Analysis continued */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Analisis & Peluang (Lanjutan)</Text>

        <Text style={styles.sectionTitle}>SEO Landscape di Indonesia</Text>
        <Text style={styles.paragraph}>
          Indonesia memiliki lebih dari 200 juta pengguna internet aktif, dengan Google sebagai mesin pencari dominan (&gt;95% market share).
          Ini menciptakan peluang besar bagi bisnis yang mampu mengoptimasi presence mereka di search engine.
        </Text>

        <Text style={styles.paragraph}>
          Di industri {industryLabel}, persaingan SEO terus meningkat seiring dengan digitalisasi bisnis pasca-pandemi.
          Bisnis yang tidak berinvestasi di SEO akan tertinggal dari kompetitor yang lebih agresif dalam digital marketing.
        </Text>

        <Text style={styles.sectionTitle}>Key Success Factors</Text>
        <View style={styles.featureList}>
          {[
            'Technical SEO yang solid sebagai fondasi',
            'Content strategy yang fokus pada user intent',
            'Link building berkualitas untuk authority building',
            'Local SEO untuk menjangkau audiens lokal',
            'Continuous optimization berdasarkan data',
          ].map((item, i) => (
            <View key={i} style={styles.featureItem}>
              <View style={styles.bullet} />
              <Text style={styles.featureText}>{item}</Text>
            </View>
          ))}
        </View>

        <PageFooter pageNum={7} />
      </Page>

      {/* Strategy & Methodology */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Strategi & Metodologi</Text>

        <Text style={styles.paragraph}>
          Kami menggunakan metodologi SEO yang teruji dan terbukti efektif untuk berbagai industri.
          Pendekatan kami berfokus pada sustainable growth, bukan quick wins yang berisiko.
        </Text>

        {seoMethodology.map((method, i) => (
          <View key={i} style={styles.methodologyBox}>
            <Text style={styles.methodologyPhase}>{method.phase} - {method.duration}</Text>
            <Text style={styles.methodologyTitle}>{method.title}</Text>
            <Text style={styles.methodologyDesc}>{method.description}</Text>
          </View>
        ))}

        <PageFooter pageNum={8} />
      </Page>

      {/* Deliverables */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Deliverables</Text>

        <Text style={styles.sectionTitle}>Paket {selectedPackage.name}</Text>
        <Text style={styles.paragraph}>
          Berikut adalah layanan dan deliverables yang akan Anda terima dengan paket {selectedPackage.name}:
        </Text>

        <View style={styles.featureList}>
          {selectedPackage.features.map((feature, i) => (
            <View key={i} style={styles.featureItem}>
              <View style={styles.bullet} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Monthly Deliverables</Text>
        <View style={styles.featureList}>
          {[
            'Comprehensive performance report',
            'Keyword ranking updates',
            'Traffic & conversion analysis',
            'Action items & recommendations',
            'Strategy review & optimization',
          ].map((item, i) => (
            <View key={i} style={styles.featureItem}>
              <View style={styles.bullet} />
              <Text style={styles.featureText}>{item}</Text>
            </View>
          ))}
        </View>

        <PageFooter pageNum={9} />
      </Page>

      {/* Timeline */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Timeline Implementasi</Text>

        {timeline.map((phase, i) => (
          <View key={i} style={styles.timelineBox}>
            <Text style={styles.timelinePeriod}>{phase.period}</Text>
            <Text style={styles.timelineTitle}>{phase.title}</Text>
            <View style={styles.featureList}>
              {phase.activities.map((activity, j) => (
                <View key={j} style={styles.featureItem}>
                  <View style={styles.bullet} />
                  <Text style={styles.featureText}>{activity}</Text>
                </View>
              ))}
            </View>
            <Text style={{ fontSize: 10, color: colors.primary, marginTop: 8, fontStyle: 'italic' }}>
              Expected: {phase.expectedResults}
            </Text>
          </View>
        ))}

        <PageFooter pageNum={10} />
      </Page>

      {/* Investment */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Investment & Pricing</Text>

        <View style={styles.packageBox}>
          <View style={styles.packageHeader}>
            <View>
              <Text style={styles.packageName}>{selectedPackage.name}</Text>
              <Text style={styles.packageDuration}>{selectedPackage.duration}</Text>
            </View>
            <Text style={styles.packagePrice}>
              {clientInfo.customPrice || selectedPackage.price}
            </Text>
          </View>
          <View style={styles.featureList}>
            {selectedPackage.features.map((feature, i) => (
              <View key={i} style={styles.featureItem}>
                <View style={styles.bullet} />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>Informasi Pembayaran</Text>
        <View style={styles.paymentBox}>
          <Text style={styles.bankInfo}>Bank: {companyInfo.bank}</Text>
          <Text style={styles.bankInfo}>No. Rekening: {companyInfo.accountNumber}</Text>
          <Text style={styles.bankInfo}>Atas Nama: {companyInfo.accountName}</Text>
        </View>

        <Text style={{ fontSize: 10, color: colors.gray, marginTop: 15 }}>
          * Harga belum termasuk PPN 11%
        </Text>
        <Text style={{ fontSize: 10, color: colors.gray, marginTop: 4 }}>
          * Pembayaran dilakukan di muka setiap awal bulan
        </Text>

        <PageFooter pageNum={11} />
      </Page>

      {/* Terms & Conditions */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Syarat & Ketentuan</Text>

        {termsAndConditions.map((section, i) => (
          <View key={i} style={styles.termsSection}>
            <Text style={styles.termsTitle}>{i + 1}. {section.title}</Text>
            {section.items.map((item, j) => (
              <Text key={j} style={styles.termsItem}>• {item}</Text>
            ))}
          </View>
        ))}

        <View style={{ marginTop: 20, padding: 15, backgroundColor: colors.lightGray, borderRadius: 8 }}>
          <Text style={{ fontSize: 10, color: colors.gray, textAlign: 'center' }}>
            Dengan menyetujui proposal ini, klien dianggap telah membaca dan menyetujui
            seluruh syarat dan ketentuan yang berlaku.
          </Text>
        </View>

        <PageFooter pageNum={12} />
      </Page>

      {/* Next Steps */}
      <Page size="A4" style={styles.page}>
        <PageHeader />
        <Text style={styles.pageTitle}>Next Steps</Text>

        <Text style={styles.paragraph}>
          Kami sangat antusias untuk membantu {clientInfo.companyName} mencapai goals SEO-nya.
          Berikut adalah langkah-langkah untuk memulai kerjasama kita:
        </Text>

        {[
          {
            step: 1,
            title: 'Review & Approval',
            desc: 'Review proposal ini dan hubungi kami jika ada pertanyaan. Konfirmasi persetujuan via email atau WhatsApp.',
          },
          {
            step: 2,
            title: 'Pembayaran Invoice',
            desc: 'Setelah deal disepakati, invoice bulan pertama akan dikirim. Lakukan pembayaran untuk memulai project.',
          },
          {
            step: 3,
            title: 'Onboarding & Kickoff',
            desc: 'Tim kami akan menghubungi untuk onboarding, mengumpulkan akses yang diperlukan, dan kickoff meeting.',
          },
          {
            step: 4,
            title: 'Execution',
            desc: 'Tim SEO mulai bekerja! Anda akan menerima update berkala sesuai jadwal yang disepakati.',
          },
        ].map((item) => (
          <View key={item.step} style={styles.nextStepsBox}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{item.step}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontWeight: 'bold', color: colors.dark, marginBottom: 4 }}>
                  {item.title}
                </Text>
                <Text style={{ fontSize: 10, color: colors.gray, lineHeight: 1.5 }}>
                  {item.desc}
                </Text>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.contactBox}>
          <Text style={styles.contactTitle}>Hubungi Kami</Text>
          <Text style={styles.contactItem}>{companyInfo.phone} (WhatsApp)</Text>
          <Text style={styles.contactItem}>{companyInfo.email}</Text>
          <Text style={styles.contactItem}>{companyInfo.website}</Text>
          <Text style={{ ...styles.contactItem, marginTop: 10 }}>{companyInfo.address}</Text>
        </View>

        <View style={{ marginTop: 30, alignItems: 'center' }}>
          <Text style={{ fontSize: 12, fontWeight: 'bold', color: colors.primary }}>
            Terima kasih atas kepercayaan Anda!
          </Text>
          <Text style={{ fontSize: 10, color: colors.gray, marginTop: 4 }}>
            {companyInfo.name} - {companyInfo.tagline}
          </Text>
        </View>

        <PageFooter pageNum={13} />
      </Page>
    </Document>
  );
}

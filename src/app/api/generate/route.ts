import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { ClientInfo, GeneratedContent } from '@/lib/types';
import { companyInfo, packages, industries } from '@/lib/constants';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function POST(request: NextRequest) {
  try {
    const clientInfo: ClientInfo = await request.json();

    const industryLabel = industries.find(i => i.value === clientInfo.industry)?.label || clientInfo.industry;
    const selectedPackage = packages[clientInfo.selectedPackage];
    const goalsText = clientInfo.goals.join(', ');

    const prompt = `Kamu adalah senior SEO strategist di ${companyInfo.name}, agency digital marketing terkemuka di Indonesia dengan ${companyInfo.clients} klien dan ${companyInfo.projects} project.

Generate konten proposal SEO profesional untuk klien berikut:

INFORMASI KLIEN:
- Nama Perusahaan: ${clientInfo.companyName}
- Nama PIC: ${clientInfo.picName}
- Industri: ${industryLabel}
- Website: ${clientInfo.website || 'Belum ada website'}
- Goals: ${goalsText}
- Paket: ${selectedPackage.name} (${selectedPackage.price})
- Catatan tambahan: ${clientInfo.notes || 'Tidak ada'}

Buatkan konten proposal dalam format JSON dengan struktur:

{
  "executiveSummary": "2-3 paragraf executive summary yang personal dan relevan untuk ${clientInfo.companyName}. Sebutkan industri mereka (${industryLabel}), goals mereka, dan bagaimana SEO akan membantu. Profesional tapi engaging.",

  "industryAnalysis": "2-3 paragraf analisis mendalam tentang peluang SEO di industri ${industryLabel}. Sertakan statistik umum, tren, dan potensi growth yang realistis. Fokus pada peluang spesifik untuk ${clientInfo.companyName}.",

  "whyCreativism": "2-3 paragraf mengapa ${clientInfo.companyName} harus memilih Creativism. Tailored untuk kebutuhan mereka berdasarkan goals: ${goalsText}. Highlight expertise di industri ${industryLabel} jika relevan.",

  "customStrategy": "2-3 paragraf strategi SEO yang direkomendasikan untuk ${clientInfo.companyName}. Specific action items yang relevan dengan paket ${selectedPackage.name} dan industri ${industryLabel}. Buat realistis dan actionable."
}

PENTING:
- Gunakan bahasa Indonesia yang profesional
- Jangan gunakan placeholder seperti [nama] atau [industri]
- Semua konten harus spesifik untuk klien ini
- Hindari klaim yang tidak realistis
- Fokus pada value dan hasil yang bisa dicapai

Berikan HANYA JSON response, tanpa text lain.`;

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

    // Extract JSON from response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Failed to parse AI response');
    }

    const generatedContent: GeneratedContent = JSON.parse(jsonMatch[0]);

    return NextResponse.json(generatedContent);
  } catch (error) {
    console.error('Error generating content:', error);
    return NextResponse.json(
      { error: 'Failed to generate proposal content' },
      { status: 500 }
    );
  }
}

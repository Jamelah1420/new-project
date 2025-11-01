import { NextRequest, NextResponse } from 'next/server';
import PptxGenJS from 'pptxgenjs';

const templates: Record<string, { primary: string; secondary: string; background: string }> = {
  professional: { primary: '1E40AF', secondary: '3B82F6', background: 'FFFFFF' },
  modern: { primary: '7C3AED', secondary: 'A78BFA', background: 'FFFFFF' },
  minimal: { primary: '374151', secondary: '6B7280', background: 'FFFFFF' },
  vibrant: { primary: 'EA580C', secondary: 'FB923C', background: 'FFFFFF' },
  nature: { primary: '047857', secondary: '10B981', background: 'FFFFFF' },
  elegant: { primary: '1E3A8A', secondary: '60A5FA', background: 'FFFFFF' },
};

export async function POST(request: NextRequest) {
  try {
    const { content, template } = await request.json();

    if (!content || !content.slides) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    const pres = new PptxGenJS();
    const colors = templates[template] || templates.professional;

    // Set presentation properties
    pres.author = 'AI PPT Generator';
    pres.company = 'Bloom AI';
    pres.subject = 'AI Generated Presentation';
    pres.title = 'Presentation';

    // Define master slide layout
    pres.defineSlideMaster({
      title: 'MASTER_SLIDE',
      background: { color: colors.background },
      objects: [
        {
          line: {
            x: 0.5,
            y: 0.13,
            w: 9.0,
            h: 0,
            line: { color: colors.primary, width: 3 },
          },
        },
      ],
    });

    // Generate slides
    content.slides.forEach((slideData: any, index: number) => {
      const slide = pres.addSlide({ masterName: 'MASTER_SLIDE' });

      if (index === 0) {
        // Title slide
        slide.background = { color: colors.primary };
        slide.addText(slideData.title, {
          x: 0.5,
          y: 2.5,
          w: 9.0,
          h: 1.5,
          fontSize: 44,
          bold: true,
          color: 'FFFFFF',
          align: 'center',
          valign: 'middle',
        });
        if (slideData.points && slideData.points.length > 0) {
          slide.addText(slideData.points.join(' • '), {
            x: 1.0,
            y: 4.5,
            w: 8.0,
            h: 0.5,
            fontSize: 18,
            color: 'FFFFFF',
            align: 'center',
          });
        }
      } else {
        // Content slide
        slide.addText(slideData.title, {
          x: 0.5,
          y: 0.5,
          w: 9.0,
          h: 0.75,
          fontSize: 32,
          bold: true,
          color: colors.primary,
        });

        if (slideData.points && slideData.points.length > 0) {
          const bulletPoints = slideData.points.map((point: string) => ({
            text: point,
            options: {
              bullet: true,
              fontSize: 18,
              color: '333333',
              breakLine: true,
            },
          }));

          slide.addText(bulletPoints, {
            x: 0.8,
            y: 1.8,
            w: 8.4,
            h: 4.0,
            fontSize: 18,
            color: '333333',
            bullet: { type: 'number' },
          });
        }

        // Add slide number
        slide.addText(`${index + 1}`, {
          x: 9.2,
          y: 5.2,
          w: 0.5,
          h: 0.3,
          fontSize: 12,
          color: '999999',
          align: 'right',
        });
      }
    });

    // Generate PowerPoint file
    const buffer = await pres.write({ outputType: 'arraybuffer' });

    return new NextResponse(buffer as ArrayBuffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'Content-Disposition': `attachment; filename="presentation-${Date.now()}.pptx"`,
      },
    });
  } catch (error) {
    console.error('Error generating PowerPoint:', error);
    return NextResponse.json(
      { error: 'Failed to generate PowerPoint file' },
      { status: 500 }
    );
  }
}

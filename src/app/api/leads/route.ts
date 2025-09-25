import { NextRequest, NextResponse } from 'next/server';
import { LeadFormData } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const data: LeadFormData = await request.json();

    // Validate required fields
    if (!data.name || !data.email || !data.phone || !data.insuranceType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // In a real application, you would:
    // 1. Save to your database
    // 2. Send to Google Sheets via API
    // 3. Send email notifications
    // 4. Integrate with CRM systems

    // For demo purposes, we'll just log the data
    console.log('Lead captured:', {
      ...data,
      timestamp: new Date().toISOString(),
      ip: request.ip || request.headers.get('x-forwarded-for'),
      userAgent: request.headers.get('user-agent'),
    });

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In a real implementation, you would integrate with Google Sheets:
    /*
    const response = await fetch('https://sheets.googleapis.com/v4/spreadsheets/YOUR_SHEET_ID/values/Sheet1!A:F:append', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GOOGLE_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [[
          data.name,
          data.email,
          data.phone,
          data.insuranceType,
          data.message || '',
          data.source,
          new Date().toISOString()
        ]]
      })
    });
    */

    return NextResponse.json(
      { 
        success: true, 
        message: 'Lead captured successfully',
        leadId: `lead_${Date.now()}` 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error capturing lead:', error);
    return NextResponse.json(
      { error: 'Failed to capture lead' },
      { status: 500 }
    );
  }
}

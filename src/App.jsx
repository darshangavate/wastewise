
import React, { useMemo, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { MapPin, Gift, QrCode, Truck, Camera, Gauge, Leaf, CircleUser, Building2, ShoppingCart, LineChart as LineChartIcon, Bell, Settings, CheckCircle2, AlertTriangle, FileText, LogOut, Trophy, Wallet, Layers3, Boxes, ShieldCheck, Factory, CalendarDays } from 'lucide-react'
import { ResponsiveContainer, LineChart as RLineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

/** Data **/
const mockCO2Series = [
  { month: 'Jan', kg: 210 }, { month: 'Feb', kg: 260 }, { month: 'Mar', kg: 190 },
  { month: 'Apr', kg: 310 }, { month: 'May', kg: 340 }, { month: 'Jun', kg: 380 },
]
const mockPickups = [
  { id: 'GG-1021', citizen: 'Asha Patil', ward: 'Ward 7', date: 'Today 09:20', status: 'Verified', grade: 'A' },
  { id: 'GG-1022', citizen: 'Ravi Kumar', ward: 'Ward 7', date: 'Today 10:05', status: 'Flagged', grade: 'C' },
  { id: 'GG-1023', citizen: 'Meera Shah', ward: 'Ward 3', date: 'Yesterday', status: 'Verified', grade: 'B' },
]
const listings = [
  { id: 'PET-B01', material: 'PET Flakes', weight: 1000, grade: 'A', price: 28, location: 'Pune MRF' },
  { id: 'HDPE-B09', material: 'HDPE Bales', weight: 800, grade: 'B', price: 22, location: 'PCMC MRF' },
  { id: 'MIX-B14', material: 'Mixed Plastics', weight: 1200, grade: 'C', price: 12, location: 'Nashik MRF' },
]
const wards = [
  { name: 'Ward 1', segregation: 72 },
  { name: 'Ward 2', segregation: 64 },
  { name: 'Ward 3', segregation: 81 },
  { name: 'Ward 7', segregation: 88 },
]

/** Reusable **/
function Kpi({ label, value, icon: Icon, hint }) {
  return (
    <Card className='shadow-sm'>
      <CardContent className='p-4 flex items-center gap-3'>
        <div className='rounded-xl p-3 bg-muted'><Icon size={18}/></div>
        <div>
          <div className='text-xs text-muted-foreground'>{label}</div>
          <div className='kpi-number leading-tight'>{value}</div>
          {hint && <div className='text-xs text-muted-foreground'>{hint}</div>}
        </div>
      </CardContent>
    </Card>
  )
}

function Header({ role, onLogout }) {
  return (
    <div className='flex items-center justify-between py-3 px-2 climate-header rounded-xl'>
      <div className='flex items-center gap-3'>
        <div className='font-black h1'>WasteWise</div>
        <Badge>Prototype</Badge>
      </div>
      <div className='flex items-center gap-2'>
        <Badge className='px-2 py-1'>{role}</Badge>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant='ghost' aria-label='settings'><Settings size={18}/></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            <DropdownMenuLabel>Quick actions</DropdownMenuLabel>
            <DropdownMenuItem><Bell size={14}/> Notifications</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onLogout}><LogOut size={14}/> Switch role</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

function MobileTabBar({ nav, active, onChange }){
  if (!nav) return null
  return (
    <div className='mobile-tabbar'>
      {nav.map(n => (
        <Button key={n.key} onClick={() => onChange(n.key)} data-variant={active===n.key?'default':'secondary'}>
          <n.icon size={16}/><span className='text-sm'>{n.label}</span>
        </Button>
      ))}
    </div>
  )
}

function Section({ title, icon: Icon, children }){
  return (
    <Card>
      <CardHeader>
        <CardTitle className='flex items-center gap-2'>{Icon && <Icon size={18}/>} {title}</CardTitle>
      </CardHeader>
      <CardContent className='grid gap-3'>{children}</CardContent>
    </Card>
  )
}

function Shell({ role, children, onLogout }) {
  const nav = useMemo(() => ({
    Citizen: [
      { key: 'overview', label: 'Overview', icon: CircleUser },
      { key: 'pickup', label: 'Pickup', icon: QrCode },
      { key: 'rewards', label: 'Rewards', icon: Gift },
    ],
    'Pickup Crew': [
      { key: 'route', label: 'Route', icon: Truck },
      { key: 'scan', label: 'Scan', icon: QrCode },
      { key: 'upload', label: 'Upload', icon: Camera },
    ],
    'ULB/MRF': [
      { key: 'dashboard', label: 'Dashboard', icon: LineChartIcon },
      { key: 'grading', label: 'Grading', icon: Gauge },
      { key: 'reports', label: 'Reports', icon: FileText },
    ],
    Buyer: [
      { key: 'market', label: 'Market', icon: ShoppingCart },
      { key: 'orders', label: 'Orders', icon: Layers3 },
      { key: 'footprint', label: 'CO₂', icon: Leaf },
    ],
  })[role], [role])

  const [tab, setTab] = useState(nav?.[0]?.key ?? 'overview')

  return (
    <div className='container'>
      <Header role={role} onLogout={onLogout} />
      <div className='grid gap-4 climate-section'>
        {children(tab)}
      </div>
      <MobileTabBar nav={nav} active={tab} onChange={setTab} />
    </div>
  )
}

/** Citizen **/
function CitizenViews({ tab }) {
  if (tab === 'pickup') return <CitizenPickup/>
  if (tab === 'rewards') return <CitizenRewards/>
  return <CitizenOverview/>
}

function CitizenOverview() {
  return (
    <div className='grid md:grid-cols-3 gap-4'>
      <Kpi label='Segregation Score' value='92%' icon={ShieldCheck} hint='This week' />
      <Kpi label='Pickups Verified' value='24' icon={CheckCircle2} hint='This month' />
      <Kpi label='CO₂e avoided' value='182 kg' icon={Leaf} hint='Est. via routes' />

      <Section title='Upcoming pickups' icon={CalendarDays}>
        {[
          { when: 'Tomorrow 8:30', type: 'Dry waste', crew: 'Truck #12' },
          { when: 'Fri 8:30', type: 'Wet waste', crew: 'Truck #8' },
        ].map((r) => (
          <div key={r.when} className='flex items-center justify-between rounded-xl border p-3 bg-eco'>
            <div>
              <div className='font-medium'>{r.when}</div>
              <div className='text-sm text-muted-foreground'>{r.type} • {r.crew}</div>
            </div>
            <Button variant='outline' className='rounded-full'><MapPin size={14}/>View</Button>
          </div>
        ))}
      </Section>

      <Section title='CO₂ trend' icon={LineChartIcon}>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width='100%' height='100%'>
            <RLineChart data={mockCO2Series} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              {/* Mobile: minimal chrome */}
              <CartesianGrid strokeDasharray='3 3' />
              <XAxis dataKey='month' hide={true}/>
              <YAxis width={28} hide={true}/>
              <Tooltip />
              <Line type='monotone' dataKey='kg' />
            </RLineChart>
          </ResponsiveContainer>
        </div>
      </Section>
    </div>
  )
}

function CitizenPickup() {
  const [qr, setQr] = useState('')
  const [imgChosen, setImgChosen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  return (
    <div className='grid md:grid-cols-3 gap-4'>
      <Section title='QR pickup proof' icon={QrCode}>
        <div className='rounded-xl border p-3 bg-eco'>
          <div className='font-medium mb-2'>Scan truck QR or enter code</div>
          <Input placeholder='Enter code e.g. GG-1021' value={qr} onChange={(e)=>setQr(e.target.value)} />
          <div className='text-xs text-muted-foreground mt-2'>Links your pickup to rewards and grading</div>
        </div>

        <div className='rounded-xl border p-3'>
          <div className='font-medium mb-2 flex items-center gap-2'><Camera size={18}/> Upload segregation photo</div>
          <div className='text-sm text-muted-foreground mb-3'>Clear photo of your two-bin segregation.</div>
          <div className='flex items-center gap-2'>
            <Button variant='secondary' onClick={()=>setImgChosen(true)} className='rounded-full'><Camera size={14}/>Choose image</Button>
            {imgChosen && <Badge className='rounded-full'>photo.jpg selected</Badge>}
          </div>
        </div>

        <div className='flex items-center gap-3'>
          <Checkbox id='consent' defaultChecked />
          <Label htmlFor='consent' className='text-sm'>I agree to share pickup data for rewards and grading</Label>
        </div>

        <Button className='rounded-full' disabled={!qr || !imgChosen} onClick={()=>setSubmitted(true)}>
          <CheckCircle2 size={14}/> Submit proof
        </Button>

        {submitted && (
          <div className='rounded-xl border p-4 bg-muted'>
            <div className='font-medium flex items-center gap-2' style={{color:'#047857'}}><CheckCircle2 size={16}/> Submitted!</div>
            <div className='text-sm text-muted-foreground'>AI grading pending. You'll be notified once verified.</div>
          </div>
        )}
      </Section>

      <Section title='Tips to keep grade A'>
        <details className='rounded-xl border p-3' open>
          <summary className='font-semibold cursor-pointer'>Quick tips</summary>
          <div className='grid gap-2 text-sm text-muted-foreground mt-2'>
            <div>• Keep wet & dry bins separate.</div>
            <div>• Rinse bottles before disposal.</div>
            <div>• Tie bags loosely for easy inspection.</div>
            <div>• Place bins outside by 8:30am.</div>
          </div>
        </details>
      </Section>
    </div>
  )
}

/** Crew **/
function CrewViews({ tab }) {
  if (tab === 'scan') return <CrewScan/>
  if (tab === 'upload') return <CrewUpload/>
  return <CrewRoute/>
}

function CrewRoute() {
  return (
    <div className='grid md:grid-cols-3 gap-4'>
      <Section title="Today's route" icon={Truck}>
        <div className='rounded-xl border p-6 text-center text-sm text-muted-foreground bg-eco'>
          Map placeholder • 26 stops • Distance 18.4 km
        </div>
        <div className='grid gap-3'>
          {mockPickups.map(p => (
            <div key={p.id} className='rounded-xl border p-3 flex items-center justify-between'>
              <div>
                <div className='font-medium'>{p.citizen} <span className='text-muted-foreground'>({p.ward})</span></div>
                <div className='text-xs text-muted-foreground'>{p.date}</div>
              </div>
              <Badge className='rounded-full'>{p.status}</Badge>
            </div>
          ))}
        </div>
      </Section>

      <Section title='KPIs'>
        <div className='text-sm'>Pickups completed</div>
        <Progress value={66} />
        <div className='text-sm'>CO₂e saved today</div>
        <div className='kpi-number'>12.8 kg</div>
      </Section>
    </div>
  )
}

function CrewScan() {
  return (
    <div className='grid md:grid-cols-3 gap-4'>
      <Section title='Scan & verify' icon={QrCode}>
        <div className='rounded-xl border p-6 text-center text-sm text-muted-foreground'>Camera/QR placeholder</div>
        <div className='grid gap-3'>
          {mockPickups.map((p) => (
            <div key={p.id} className='rounded-xl border p-3'>
              <div className='flex items-center justify-between'>
                <div className='font-medium'>{p.id}</div>
                <Badge className='rounded-full'>{p.grade}</Badge>
              </div>
              <div className='text-sm text-muted-foreground'>{p.citizen} • {p.ward}</div>
              <div className='text-xs mt-2'>Status: {p.status}</div>
              <div className='mt-2 flex gap-2'>
                <Button variant='secondary' className='rounded-full'>Mark done</Button>
                <Button variant='outline' className='rounded-full'>Flag contamination</Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title='Notes'>
        <details className='rounded-xl border p-3'>
          <summary className='font-semibold cursor-pointer'>Crew notes</summary>
          <div className='grid gap-2 text-sm mt-2'>
            <div>• Replace QR on Truck #8</div>
            <div>• Low participation in Lane 4</div>
          </div>
        </details>
      </Section>
    </div>
  )
}

function CrewUpload() {
  return (
    <Section title='Upload contamination photo' icon={Camera}>
      <div className='rounded-xl border p-6 text-center text-sm text-muted-foreground'>Photo picker placeholder</div>
      <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-2'>
        <Button variant='secondary'>Grade A</Button>
        <Button variant='secondary'>Grade B</Button>
        <Button variant='secondary'>Grade C</Button>
      </div>
      <Button>Submit</Button>
    </Section>
  )
}

/** Staff **/
function StaffViews({ tab }) {
  if (tab === 'grading') return <StaffGrading/>
  if (tab === 'reports') return <StaffReports/>
  return <StaffDashboard/>
}

function StaffDashboard() {
  return (
    <div className='grid md:grid-cols-3 gap-4'>
      <Kpi label="Today's pickups" value='132' icon={Truck} />
      <Kpi label='Avg. citizen grade' value='B+' icon={ShieldCheck} />
      <Kpi label='MRF throughput' value='6.2 T' icon={Factory} />

      <Section title='Ward segregation performance'>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width='100%' height='100%'>
            <BarChart data={wards}>
              <CartesianGrid strokeDasharray='3 3' />
              <XAxis dataKey='name' hide={true}/>
              <YAxis width={28} />
              <Tooltip />
              <Bar dataKey='segregation' />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Section>

      <Section title='Alerts'>
        <div className='grid gap-2 text-sm'>
          <div className='flex items-center gap-2'><AlertTriangle size={16}/> High contamination in Ward 2</div>
          <div className='flex items-center gap-2'><AlertTriangle size={16}/> Truck #5 delayed</div>
        </div>
      </Section>
    </div>
  )
}

function StaffGrading() {
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState(null)

  function fakeRun(){
    setRunning(true)
    setTimeout(()=>{
      setResult({ grade: 'A', contamination: '2%', notes: 'Clean segregation; minor labels present.' })
      setRunning(false)
    }, 900)
  }

  return (
    <div className='grid md:grid-cols-3 gap-4'>
      <Section title='Computer Vision Grader' icon={Gauge}>
        <div className='rounded-xl border p-6 text-center text-sm text-muted-foreground'>Image preview placeholder</div>
        <div className='flex items-center gap-2'>
          <Button className='rounded-full' onClick={fakeRun} disabled={running}>{running ? 'Analyzing…' : 'Run AI Grade'}</Button>
          {result && <Badge className='rounded-full'>Grade {result.grade}</Badge>}
        </div>
        {result && (
          <div className='rounded-xl border p-4 bg-muted'>
            <div className='font-medium'>Contamination: {result.contamination}</div>
            <div className='text-sm text-muted-foreground'>{result.notes}</div>
          </div>
        )}
      </Section>

      <Section title='Data layer'>
        <div className='grid gap-2 text-sm'>
          <div className='flex items-center gap-2'><Boxes size={16}/> Object store: photos & docs</div>
          <div className='flex items-center gap-2'><Building2 size={16}/> PostGIS: routes & geodata</div>
          <div className='flex items-center gap-2'><Wallet size={16}/> MongoDB: wallets & events</div>
        </div>
      </Section>
    </div>
  )
}

function StaffReports() {
  return (
    <div className='grid md:grid-cols-3 gap-4'>
      <Section title='Monthly report builder'>
        <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-3'>
          <Button variant='secondary'>Month: May</Button>
          <Button variant='secondary'>Ward: Ward 7</Button>
          <Button><FileText size={16}/> Generate PDF</Button>
        </div>
        <div className='rounded-xl border p-6 text-center text-sm text-muted-foreground'>Preview area</div>
      </Section>

      <Section title='KPIs'>
        <div className='text-sm'>Recycling rate</div>
        <Progress value={74} />
        <div className='text-sm'>Citizen participation</div>
        <Progress value={63} />
      </Section>
    </div>
  )
}

/** Buyer **/
function BuyerViews({ tab }) {
  if (tab === 'orders') return <BuyerOrders/>
  if (tab === 'footprint') return <BuyerFootprint/>
  return <BuyerMarket/>
}

function BuyerMarket() {
  return (
    <div className='grid gap-4'>
      <div className='grid md:grid-cols-3 gap-4'>
        {listings.map((l) => (
          <Card key={l.id} className='shadow-sm'>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'><Boxes size={18}/> {l.material}</CardTitle>
            </CardHeader>
            <CardContent className='grid gap-2 text-sm'>
              <div className='flex items-center justify-between'><span>Listing</span><span className='font-medium'>{l.id}</span></div>
              <div className='flex items-center justify-between'><span>Weight</span><span>{l.weight} kg</span></div>
              <div className='flex items-center justify-between'><span>Grade</span><Badge className='rounded-full'>{l.grade}</Badge></div>
              <div className='flex items-center justify-between'><span>Price</span><span className='font-medium'>₹{l.price}/kg</span></div>
              <div className='flex items-center justify-between'><span>Location</span><span>{l.location}</span></div>
              <div className='flex gap-2 pt-2'>
                <Button className='rounded-full'><ShoppingCart size={16}/> Buy</Button>
                <Button className='rounded-full' variant='outline'>RFQ</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function BuyerOrders() {
  return (
    <Section title='RFQs & Orders'>
      <div className='rounded-xl border p-3 flex items-center justify-between'>
        <div>
          <div className='font-medium'>RFQ #1241 • PET Flakes</div>
          <div className='text-muted-foreground'>Qty 1T • Delivery: 5 days</div>
        </div>
        <Badge className='rounded-full'>Negotiating</Badge>
      </div>
      <div className='rounded-xl border p-3 flex items-center justify-between'>
        <div>
          <div className='font-medium'>Order #893 • HDPE Bales</div>
          <div className='text-muted-foreground'>Qty 800 kg • Dispatch in 2 days</div>
        </div>
        <Badge className='rounded-full' variant='outline'>Awaiting pickup</Badge>
      </div>
    </Section>
  )
}

function BuyerFootprint() {
  const data = [
    { name: 'Transport', value: 40 },
    { name: 'Processing', value: 24 },
    { name: 'Packaging', value: 12 },
    { name: 'Others', value: 20 },
  ]
  return (
    <div className='grid md:grid-cols-3 gap-4'>
      <Section title='CO₂e calculator (overview)'>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width='100%' height='100%'>
            <PieChart>
              <Pie data={data} dataKey='value' nameKey='name' label />
              {data.map((_, i) => <Cell key={i} />)}
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Section>
      <Section title='Assumptions'>
        <div className='text-sm grid gap-2'>
          <div>• 120 km average transport distance</div>
          <div>• Euro VI trucks</div>
          <div>• Grid electricity @ 0.74 kg/kWh</div>
        </div>
      </Section>
    </div>
  )
}

/** Role picker & root **/
const roles = [
  { key: 'Citizen', icon: CircleUser, blurb: 'Rewards, grade & pickup proof' },
  { key: 'Pickup Crew', icon: Truck, blurb: 'Routes, scan & photo uploads' },
  { key: 'ULB/MRF', icon: Building2, blurb: 'AI grading, analytics & reports' },
  { key: 'Buyer', icon: ShoppingCart, blurb: 'Marketplace & RFQs' },
]

function RolePicker({ onSelect }) {
  return (
    <div className='min-h-[70vh] grid place-items-center p-4'>
      <div className='container' style={{paddingBottom:0}}>
        <div className='text-center mb-6'>
          <div className='h1'>City-scale, auditable waste platform</div>
          <div className='text-muted-foreground mt-2'>QR-verified pickups, AI contamination grading, rewards and a digital marketplace</div>
        </div>
        <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-4'>
          {roles.map((r) => (
            <Card key={r.key} className='shadow-sm'>
              <CardContent className='p-4 grid gap-3'>
                <div className='rounded-xl p-3 bg-muted w-fit'><r.icon size={20}/></div>
                <div className='font-semibold text-lg'>{r.key}</div>
                <div className='text-sm text-muted-foreground'>{r.blurb}</div>
                <Button className='rounded-full' onClick={() => onSelect(r.key)}>Enter</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function WasteWisePrototype() {
  const [role, setRole] = useState(null)
  return !role ? <RolePicker onSelect={setRole} /> : (
    <Shell role={role} onLogout={() => setRole(null)}>
      {(tab) => (
        role === 'Citizen' ? <CitizenViews tab={tab}/> :
        role === 'Pickup Crew' ? <CrewViews tab={tab}/> :
        role === 'ULB/MRF' ? <StaffViews tab={tab}/> :
        <BuyerViews tab={tab}/>
      )}
    </Shell>
  )
}

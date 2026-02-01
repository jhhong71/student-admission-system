import React, { useState, useEffect } from 'react';
import { ChevronRight, Check, User, School, FileText, Users, AlertCircle, Printer, ArrowLeft } from 'lucide-react';

// 로컬 환경에 생성한 스타일 및 컴포넌트 불러오기
import './styles/App.scss';
import StepIndicator from './components/StepIndicator';
import { CustomCheckbox, CustomRadio } from './components/CustomInputs';

const SCHOOL_LIST = [
  "경기초등학교", "경복초등학교", "경희초등학교", "계성초등학교", "광운초등학교",
  "금성초등학교", "대광초등학교", "동광초등학교", "동북초등학교", "동산초등학교",
  "리라초등학교", "매원초등학교", "명지초등학교", "상명초등학교", "서교초등학교",
  "성신초등학교", "세종초등학교", "숭의초등학교", "신광초등학교", "알로이시오초등학교",
  "영훈초등학교", "우촌초등학교", "은석초등학교", "이대부속초등학교", "중앙대학교부속초등학교",
  "청원초등학교", "추계초등학교", "충암초등학교", "태강삼육초등학교", "한신초등학교",
  "한양초등학교", "홍대부속초등학교", "화랑초등학교"
];

export default function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    agreeTerms: false,
    agreePrivacy: false,
    childName: '',
    childBirth: '',
    childGender: 'male',
    isTwin: false,
    twinCount: 2,
    twins: [{ name: '', gender: 'male' }, { name: '', gender: 'male' }],
    parentName: '',
    parentRelation: '부',
    parentPhone: '',
    address: '',
    selectedSchool: ''
  });

  const handleAllAgree = () => {
    const newVal = !formData.agreeTerms;
    setFormData({ ...formData, agreeTerms: newVal, agreePrivacy: newVal });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleTwinChange = (index, field, value) => {
    const newTwins = [...formData.twins];
    newTwins[index][field] = value;
    setFormData(prev => ({ ...prev, twins: newTwins }));
  };

  const nextStep = () => {
    if (step === 1 && (!formData.agreeTerms || !formData.agreePrivacy)) {
      alert("모든 약관에 동의해야 진행할 수 있습니다.");
      return;
    }
    if (step === 2 && !formData.childName) {
      alert("지원자 성명을 입력해주세요.");
      return;
    }
    if (step === 2 && formData.isTwin && !formData.twins[0].name) {
      alert("쌍둥이(제2지원자) 성명을 입력해주세요.");
      return;
    }
    if (step === 3 && (!formData.parentName || !formData.parentPhone)) {
      alert("보호자 정보를 모두 입력해주세요.");
      return;
    }
    if (step === 4 && !formData.selectedSchool) {
      alert("지원할 학교를 선택해주세요.");
      return;
    }
    setStep(prev => prev + 1);
    window.scrollTo(0, 0);
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
    window.scrollTo(0, 0);
  };

  const generateTicketNumber = () => {
    return "2026-" + Math.floor(100000 + Math.random() * 900000);
  };

  const [ticketNum, setTicketNum] = useState('');

  useEffect(() => {
    if (step === 6) {
      setTicketNum(generateTicketNumber());
    }
  }, [step]);

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo-area">
            <div className="logo-badge">KSPESA</div>
            <h1>2026 사립초등학교 신입생 입학지원</h1>
          </div>
          <div className="header-sub">서울사립초등학교장회</div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        
        {step < 6 && (
          <StepIndicator 
            currentStep={step} 
            steps={["약관동의", "지원자 정보", "보호자 정보", "학교선택", "접수확인"]} 
          />
        )}

        {/* Step 1: Terms */}
        {step === 1 && (
          <div className="form-section animate-fade-in">
            <h2><FileText size={20} /> 이용약관 및 개인정보 수집 동의</h2>
            
            <div className="terms-box">
              <strong>제1조 (목적)</strong><br/>
              본 약관은 서울사립초등학교 공동 입학지원 시스템 이용에 관한 제반 사항을 규정함을 목적으로 합니다.<br/>
              <strong>제2조 (개인정보 수집)</strong><br/>
              원서 접수 및 추첨, 배정을 위해 최소한의 개인정보(성명, 생년월일, 연락처 등)를 수집합니다.<br/>
              ... (이하 생략)
            </div>
            
            <div className="agreement-group">
              <div className="all-agree-btn" onClick={handleAllAgree}>
                <div className={`check-icon ${formData.agreeTerms && formData.agreePrivacy ? 'checked' : ''}`}>
                  {(formData.agreeTerms && formData.agreePrivacy) && <Check size={14} color="white" strokeWidth={3} />}
                </div>
                <strong>전체 약관에 동의합니다.</strong>
              </div>
              
              <div className="sub-agree">
                <CustomCheckbox 
                  name="agreeTerms" 
                  checked={formData.agreeTerms} 
                  onChange={handleChange} 
                  label="시스템 이용약관 동의 (필수)" 
                />
              </div>
              <div className="sub-agree">
                <CustomCheckbox 
                  name="agreePrivacy" 
                  checked={formData.agreePrivacy} 
                  onChange={handleChange} 
                  label="개인정보 수집 및 이용 동의 (필수)" 
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Child Info */}
        {step === 2 && (
          <div className="form-section animate-fade-in">
            <h2><User size={20} /> 지원자(아동) 정보 입력</h2>

            <div className="twin-toggle-box">
              <Users size={20} className="text-primary" />
              <div>
                <CustomCheckbox 
                  name="isTwin"
                  checked={formData.isTwin}
                  onChange={handleChange}
                  label="쌍둥이(다태아) 동시 지원"
                  bold={true}
                />
                <p className="notice-text">
                  * 체크 시 쌍둥이 자녀를 한 번에 입력하며, 추첨 시 <strong>묶음추첨</strong>(동시 합격 또는 동시 불합격) 원칙이 적용됩니다.
                </p>
              </div>
            </div>

            <h3 className="text-lg font-bold mb-3">제1지원자 기본 정보</h3>
            <div className="form-grid">
              <div className="input-group">
                <label>성명 (한글)</label>
                <input 
                  type="text" 
                  name="childName" 
                  value={formData.childName} 
                  onChange={handleChange}
                  placeholder="예: 홍길동"
                />
              </div>
              <div className="input-group">
                <label>생년월일</label>
                <input 
                  type="text" 
                  name="childBirth" 
                  value={formData.childBirth} 
                  onChange={handleChange}
                  placeholder="예: 20190101"
                />
              </div>
              <div className="input-group">
                <label>성별</label>
                <div className="flex-row">
                  <CustomRadio 
                    name="childGender" value="male" 
                    checked={formData.childGender === 'male'} onChange={handleChange} label="남자" 
                  />
                  <CustomRadio 
                    name="childGender" value="female" 
                    checked={formData.childGender === 'female'} onChange={handleChange} label="여자" 
                  />
                </div>
              </div>
            </div>

            {formData.isTwin && (
              <div className="twin-form-expansion animate-fade-in">
                <h3 className="text-lg font-bold mb-3" style={{color: '#11847F'}}>제2지원자 쌍둥이 정보</h3>
                <div className="form-grid">
                  <div className="input-group">
                    <label>성명 (한글)</label>
                    <input 
                      type="text" 
                      value={formData.twins[0].name}
                      onChange={(e) => handleTwinChange(0, 'name', e.target.value)}
                      placeholder="예: 홍길순"
                    />
                  </div>
                  <div className="input-group">
                    <label>성별</label>
                    <div className="flex-row">
                      <CustomRadio 
                        name="twin1Gender" value="male" 
                        checked={formData.twins[0].gender === 'male'} 
                        onChange={() => handleTwinChange(0, 'gender', 'male')} label="남자" 
                      />
                      <CustomRadio 
                        name="twin1Gender" value="female" 
                        checked={formData.twins[0].gender === 'female'} 
                        onChange={() => handleTwinChange(0, 'gender', 'female')} label="여자" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Parent Info */}
        {step === 3 && (
          <div className="form-section animate-fade-in">
            <h2><User size={20} /> 보호자 정보 입력</h2>
            <div className="form-grid">
              <div className="input-group">
                <label>보호자 성명</label>
                <input 
                  type="text" 
                  name="parentName" 
                  value={formData.parentName} 
                  onChange={handleChange}
                />
              </div>
              <div className="input-group">
                <label>지원자와의 관계</label>
                <select 
                  name="parentRelation" 
                  value={formData.parentRelation} 
                  onChange={handleChange}
                >
                  <option value="부">부</option>
                  <option value="모">모</option>
                  <option value="조부모">조부모</option>
                  <option value="기타">기타</option>
                </select>
              </div>
            </div>
            
            <div className="input-group">
              <label>휴대폰 번호 (본인인증)</label>
              <div className="flex-row">
                <input 
                  type="tel" 
                  name="parentPhone" 
                  value={formData.parentPhone} 
                  onChange={handleChange}
                  placeholder="01012345678"
                  style={{flex: 1}}
                />
                <button className="btn btn-ghost">인증요청</button>
              </div>
            </div>

            <div className="input-group">
              <label>주소</label>
              <div className="flex-row mb-2" style={{marginBottom: '0.5rem'}}>
                <input type="text" placeholder="우편번호" readOnly style={{width: '6rem'}} />
                <button className="btn btn-ghost">주소검색</button>
              </div>
              <input 
                type="text" 
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="기본주소 및 상세주소 입력"
              />
            </div>
          </div>
        )}

        {/* Step 4: School Selection */}
        {step === 4 && (
          <div className="form-section animate-fade-in">
             <h2><School size={20} /> 지원 학교 선택</h2>
            
            <div className="warning-box">
              <AlertCircle size={16} />
              <span>모의 접수 화면입니다. 실제로는 중복 지원 제한 규정을 확인하세요.</span>
            </div>

            <div className="input-group">
              <label>지원할 학교를 선택하세요</label>
              <select 
                name="selectedSchool"
                value={formData.selectedSchool}
                onChange={handleChange}
                style={{padding: '0.75rem', fontSize: '1rem'}}
              >
                <option value="">-- 학교 선택 --</option>
                {SCHOOL_LIST.map((school, idx) => (
                  <option key={idx} value={school}>{school}</option>
                ))}
              </select>
            </div>

            {formData.selectedSchool && (
              <div className="text-center mt-6 p-6 bg-slate-50 rounded border animate-fade-in">
                 <div className="text-sm text-slate-500 mb-1">선택된 학교</div>
                 <div className="text-2xl font-bold text-primary mb-2" style={{color: '#11847F'}}>{formData.selectedSchool}</div>
                 <div className="inline-block bg-white px-2 py-1 rounded border text-xs text-slate-500">2026학년도 신입생 일반전형</div>
              </div>
            )}
          </div>
        )}

        {/* Step 5: Review */}
        {step === 5 && (
          <div className="form-section animate-fade-in">
            <h2><Check size={20} /> 작성 정보 확인</h2>
            
            <div className="info-review-box">
              <div className="header">지원 정보</div>
              <div className="content">
                <div className="row">
                  <span className="label">지원 학교</span>
                  <span className="value" style={{color: '#11847F'}}>{formData.selectedSchool}</span>
                </div>
                <div className="row">
                  <span className="label">전형 구분</span>
                  <span className="value">{formData.isTwin ? '쌍둥이(다자녀) 동시지원' : '일반 지원'}</span>
                </div>
              </div>
            </div>

            <div className="info-review-box">
              <div className="header">지원자 정보</div>
              <div className="content">
                <div className="row">
                  <span className="label">제1지원자</span>
                  <span className="value">{formData.childName} ({formData.childGender === 'male' ? '남' : '여'})</span>
                </div>
                <div className="row">
                  <span className="label">생년월일</span>
                  <span className="value">{formData.childBirth}</span>
                </div>
                {formData.isTwin && (
                   <div className="row" style={{borderTop: '1px dashed #e2e8f0', paddingTop: '0.5rem', marginTop: '0.5rem'}}>
                     <span className="label">제2지원자</span>
                     <span className="value">{formData.twins[0].name} ({formData.twins[0].gender === 'male' ? '남' : '여'})</span>
                  </div>
                )}
              </div>
            </div>

            <div className="info-review-box">
              <div className="header">보호자 정보</div>
              <div className="content">
                <div className="row">
                  <span className="label">성명</span>
                  <span className="value">{formData.parentName} ({formData.parentRelation})</span>
                </div>
                <div className="row">
                  <span className="label">연락처</span>
                  <span className="value">{formData.parentPhone}</span>
                </div>
                <div className="row">
                  <span className="label">주소</span>
                  <span className="value">{formData.address || '-'}</span>
                </div>
              </div>
            </div>

            <div style={{background: '#fef2f2', color: '#dc2626', padding: '1rem', borderRadius: '4px', textAlign: 'center', fontSize: '0.875rem', fontWeight: 'bold'}}>
              위 정보로 원서를 접수하시겠습니까?<br/>
              접수 후에는 수정이 불가능할 수 있습니다.
            </div>
          </div>
        )}

        {/* Step 6: Success */}
        {step === 6 && (
          <div className="form-section animate-fade-in" style={{textAlign: 'center', padding: '3rem 1.5rem'}}>
            <div style={{width: '4rem', height: '4rem', background: 'rgba(17, 132, 127, 0.1)', color: '#11847F', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem'}}>
              <Check size={32} />
            </div>
            <h2 style={{justifyContent: 'center', marginBottom: '0.5rem'}}>접수가 완료되었습니다!</h2>
            <p style={{color: '#64748b', marginBottom: '2rem'}}>
              2026학년도 {formData.selectedSchool} 입학원서 접수가 정상적으로 처리되었습니다.
            </p>

            <div className="receipt-container">
              <div className="receipt-label">RECEIPT</div>
              <div className="text-center text-sm text-slate-500 mb-1">접수번호</div>
              <div className="receipt-number">{ticketNum}</div>
              
              <div style={{borderTop: '1px solid #e2e8f0', paddingTop: '1rem'}}>
                 <div className="receipt-row">
                   <span className="label">학교명</span>
                   <span className="value">{formData.selectedSchool}</span>
                 </div>
                 <div className="receipt-row">
                   <span className="label">지원자</span>
                   <span className="value">
                     {formData.childName} 
                     {formData.isTwin && `, ${formData.twins[0].name}`}
                   </span>
                 </div>
              </div>
            </div>

            <div style={{display: 'flex', justifyContent: 'center', gap: '1rem'}}>
              <button onClick={() => window.print()} className="btn btn-secondary">
                <Printer size={16} /> 접수증 출력
              </button>
              <button 
                onClick={() => {
                   setStep(1); 
                   setFormData({
                    agreeTerms: false, agreePrivacy: false,
                    childName: '', childBirth: '', childGender: 'male',
                    isTwin: false, twinCount: 2, twins: [{ name: '', gender: 'male' }, { name: '', gender: 'male' }],
                    parentName: '', parentRelation: '부', parentPhone: '', address: '', selectedSchool: ''
                   });
                }} 
                className="btn btn-primary"
              >
                메인으로 이동
              </button>
            </div>
          </div>
        )}

        {/* Footer Navigation Buttons */}
        {step < 6 && (
          <div className="footer-nav">
            {step > 1 ? (
              <button onClick={prevStep} className="btn btn-secondary">
                <ArrowLeft size={16} /> 이전 단계
              </button>
            ) : <div></div>}
            
            <button onClick={nextStep} className="btn btn-primary">
              {step === 5 ? '원서 접수하기' : '다음 단계'}
              {step < 5 && <ChevronRight size={16} />}
            </button>
          </div>
        )}
      </main>
      
      <footer style={{textAlign: 'center', padding: '2rem', fontSize: '0.75rem', color: '#64748b', borderTop: '1px solid #e2e8f0', marginTop: '3rem'}}>
        <p style={{marginBottom: '0.5rem'}}>본 사이트는 2026학년도 입학 원서 접수 시뮬레이션을 위한 데모 페이지입니다.</p>
        <p>Copyright © Seoul Private Elementary School Association. All rights reserved.</p>
      </footer>
    </div>
  );
}
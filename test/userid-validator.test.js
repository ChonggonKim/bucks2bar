/**
 * User ID 유효성 검사 단위 테스트
 * 
 * 테스트 환경: Jest
 * 실행 방법: npm test
 */

// 테스트를 위해 검증 로직을 별도 함수로 분리
function checkUserId(userId) {
    const hasMinLength = userId.length >= 8;
    const hasUpperCase = /[A-Z]/.test(userId);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(userId);
    const onlyAllowedChars = /^[a-zA-Z!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/.test(userId);
    
    return {
        hasMinLength,
        hasUpperCase,
        hasSpecialChar,
        onlyAllowedChars,
        isValid: hasMinLength && hasUpperCase && hasSpecialChar && onlyAllowedChars && userId.length > 0
    };
}

describe('User ID 유효성 검사 테스트', () => {
    
    describe('최소 길이 테스트 (8자 이상)', () => {
        test('7자 ID는 실패해야 함', () => {
            const result = checkUserId('Abc@def');
            expect(result.hasMinLength).toBe(false);
        });
        
        test('8자 ID는 성공해야 함', () => {
            const result = checkUserId('Abc@defg');
            expect(result.hasMinLength).toBe(true);
        });
        
        test('8자 이상 ID는 성공해야 함', () => {
            const result = checkUserId('Abc@defgh');
            expect(result.hasMinLength).toBe(true);
        });
        
        test('빈 문자열은 실패해야 함', () => {
            const result = checkUserId('');
            expect(result.hasMinLength).toBe(false);
        });
    });
    
    describe('대문자 포함 테스트', () => {
        test('대문자가 없으면 실패해야 함', () => {
            const result = checkUserId('abc@defg');
            expect(result.hasUpperCase).toBe(false);
        });
        
        test('대문자가 1개 있으면 성공해야 함', () => {
            const result = checkUserId('Abc@defg');
            expect(result.hasUpperCase).toBe(true);
        });
        
        test('대문자가 여러 개 있으면 성공해야 함', () => {
            const result = checkUserId('ABC@DEFG');
            expect(result.hasUpperCase).toBe(true);
        });
        
        test('중간에 대문자가 있어도 성공해야 함', () => {
            const result = checkUserId('abcDefg@');
            expect(result.hasUpperCase).toBe(true);
        });
    });
    
    describe('특수문자 포함 테스트', () => {
        test('특수문자가 없으면 실패해야 함', () => {
            const result = checkUserId('Abcdefgh');
            expect(result.hasSpecialChar).toBe(false);
        });
        
        test('@가 있으면 성공해야 함', () => {
            const result = checkUserId('Abc@defg');
            expect(result.hasSpecialChar).toBe(true);
        });
        
        test('!가 있으면 성공해야 함', () => {
            const result = checkUserId('Abc!defg');
            expect(result.hasSpecialChar).toBe(true);
        });
        
        test('#가 있으면 성공해야 함', () => {
            const result = checkUserId('Abc#defg');
            expect(result.hasSpecialChar).toBe(true);
        });
        
        test('$가 있으면 성공해야 함', () => {
            const result = checkUserId('Abc$defg');
            expect(result.hasSpecialChar).toBe(true);
        });
        
        test('여러 특수문자가 있어도 성공해야 함', () => {
            const result = checkUserId('Abc@#$%^');
            expect(result.hasSpecialChar).toBe(true);
        });
    });
    
    describe('허용된 문자만 사용 테스트', () => {
        test('알파벳과 특수문자만 있으면 성공해야 함', () => {
            const result = checkUserId('Abc@defg');
            expect(result.onlyAllowedChars).toBe(true);
        });
        
        test('숫자가 포함되면 실패해야 함', () => {
            const result = checkUserId('Abc@123');
            expect(result.onlyAllowedChars).toBe(false);
        });
        
        test('한글이 포함되면 실패해야 함', () => {
            const result = checkUserId('Abc@한글');
            expect(result.onlyAllowedChars).toBe(false);
        });
        
        test('공백이 포함되면 실패해야 함', () => {
            const result = checkUserId('Abc@ defg');
            expect(result.onlyAllowedChars).toBe(false);
        });
    });
    
    describe('통합 유효성 검사 테스트', () => {
        test('모든 조건을 만족하는 ID는 유효해야 함', () => {
            const validIds = [
                'Abc@defg',
                'MyPass@word',
                'Test#User!',
                'Hello@World',
                'Admin$Pass'
            ];
            
            validIds.forEach(id => {
                const result = checkUserId(id);
                expect(result.isValid).toBe(true);
            });
        });
        
        test('8자 미만인 ID는 무효해야 함', () => {
            const result = checkUserId('Abc@de');
            expect(result.isValid).toBe(false);
        });
        
        test('대문자가 없는 ID는 무효해야 함', () => {
            const result = checkUserId('abc@defg');
            expect(result.isValid).toBe(false);
        });
        
        test('특수문자가 없는 ID는 무효해야 함', () => {
            const result = checkUserId('Abcdefgh');
            expect(result.isValid).toBe(false);
        });
        
        test('숫자가 포함된 ID는 무효해야 함', () => {
            const result = checkUserId('Abc@123def');
            expect(result.isValid).toBe(false);
        });
        
        test('빈 문자열은 무효해야 함', () => {
            const result = checkUserId('');
            expect(result.isValid).toBe(false);
        });
    });
    
    describe('엣지 케이스 테스트', () => {
        test('정확히 8자이고 모든 조건을 만족하면 유효해야 함', () => {
            const result = checkUserId('Abc@defg');
            expect(result.isValid).toBe(true);
        });
        
        test('매우 긴 ID도 조건을 만족하면 유효해야 함', () => {
            const result = checkUserId('VeryLongPassword@WithSpecialChars');
            expect(result.isValid).toBe(true);
        });
        
        test('특수문자만으로 8자 이상이지만 대문자가 없으면 무효해야 함', () => {
            const result = checkUserId('!@#$%^&*');
            expect(result.isValid).toBe(false);
        });
        
        test('대문자만으로 8자 이상이지만 특수문자가 없으면 무효해야 함', () => {
            const result = checkUserId('ABCDEFGH');
            expect(result.isValid).toBe(false);
        });
        
        test('대문자와 특수문자만으로 8자 이상이면 유효해야 함', () => {
            const result = checkUserId('ABCD@EFG');
            expect(result.isValid).toBe(true);
        });
    });
});

// Export for use in other test files or main code
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { checkUserId };
}

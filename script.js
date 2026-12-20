/* ==========================================================================
   Sofa Bed Setup Manual — 5-Language Toggle (JA/EN/KO/ZH-CN/ZH-TW),
   Browser Auto-Detect, Scroll Tracking & Lightbox
   ========================================================================== */

(() => {
  const HTML_LANG_MAP = {
    ja: "ja",
    en: "en",
    ko: "ko",
    "zh-CN": "zh-Hans",
    "zh-TW": "zh-Hant"
  };

  const TRANSLATIONS = {
    ja: {
      "meta.title": "ソファーベッド組み立てガイド | Sofa Bed Setup Guide",
      "header.brand": "ROOM GUIDE",
      "hero.eyebrow": "GUEST MANUAL — SOFA BED",
      "hero.title": "ソファーベッドの<br class=\"sp-only\">組み立てガイド",
      "hero.lead": "ソファーからダブルサイズのベッドへ、工具なしで簡単に広げられます。テレビ下の布団セットを使って、快適なベッドを準備しましょう。",
      "spec.timeLabel": "所要時間",
      "spec.timeVal": "約 3〜5 分",
      "spec.peopleLabel": "推奨人数",
      "spec.peopleVal": "1〜2 名",
      "spec.toolsLabel": "工具",
      "spec.toolsVal": "不要",
      "compare.before": "BEFORE · ソファー",
      "compare.after": "AFTER · ベッド完成",
      "nav.s1": "準備",
      "nav.s2": "引出し",
      "nav.s3": "展開",
      "nav.s4": "布団",
      "nav.s5": "完成",
      "steps.kicker": "STEP BY STEP",
      "steps.heading": "組み立て手順（全5ステップ）",
      "steps.tapHint": "写真・図解はタップすると拡大してご覧いただけます。",
      "chip.photo": "実写写真",
      "chip.diagram": "手順図解",
      "chip.afterOpen": "展開後の状態",
      "chip.bedding": "布団の置き場所",
      "chip.complete": "完成イメージ",
      "label.point": "POINT",
      "label.caution": "CAUTION",
      "s1.tag": "STEP 1 · 準備",
      "s1.title": "クッションを外し、周囲のスペースを確保する",
      "s1.p1": "ソファーの上にあるクッション（背もたれクッション×3、柄クッション×2、黒クッション×2）をすべて外し、ダイニングチェアや邪魔にならない場所へよけます。",
      "s1.p2": "手前にある木製の丸テーブルを移動し、ソファーの前方に座面を引き出すスペースを十分に確保します。",
      "s1.tip": "周囲のテレビ・観葉植物・掃除機などに接触しないようスペースを確認してください。必要に応じて、ソファー本体の向きや位置を少し調整してから広げるとスムーズです。",
      "s2.tag": "STEP 2 · 座面の操作",
      "s2.title": "座面を少し持ち上げながら、手前へ引き出す",
      "s2.p1": "座面の手前側（中央付近）の下に両手をかけ、<strong>数センチほど軽く持ち上げながら</strong>まっすぐ手前へ引き出します。",
      "s2.p2": "奥の収納・フレーム部分が見える位置（ストッパーが止まる位置）まで、しっかり引き切ります。",
      "s2.caution": "下部フレームの隙間に指や足を挟まないようご注意ください。フローリングの傷つきを防ぐため、引きずらず軽く持ち上げながら動かしてください。",
      "s3.tag": "STEP 3 · 背もたれの展開",
      "s3.title": "背もたれを前へ倒してフラットにする",
      "s3.p1": "背もたれの上部を持ち、座面を引き出して空いたスペースへ向かって<strong>前方へゆっくり倒します</strong>。",
      "s3.p2": "座面と背もたれが水平に並び、写真のようにフラットなベッド面になれば本体の展開は完了です。",
      "s3.caution": "背もたれを倒す際、中央の合わせ目や金具（ヒンジ）部分に手を挟まないよう、背もたれの上端を持ってゆっくり下ろしてください。",
      "s4.tag": "STEP 4 · 寝具の用意",
      "s4.title": "テレビ下の布団セットを取り出して敷く",
      "s4.p1": "テレビの下に置かれている布団セット（敷きパッド・シーツ・掛け布団・枕）を取り出します。",
      "s4.p2": "はじめに<strong>グレーの敷きパッドと白いシーツ</strong>を、ベッド面全体を覆うように広げます。",
      "s4.p3": "続いて白い掛け布団をその上へきれいに広げます。",
      "s4.tip": "敷きパッドでソファー中央の継ぎ目をしっかり覆うように敷くと、段差を感じにくく快適にお休みいただけます。",
      "s5.tag": "STEP 5 · 完成",
      "s5.title": "枕とクッションを並べてセッティング完了",
      "s5.p1": "頭側（壁側）にソファーの背もたれクッションを2つ並べ、ヘッドボード代わりにしてから白い枕（2個）を置きます。",
      "s5.p2": "お好みで黒クッションや柄クッションを添えれば完成です。どうぞゆっくりお休みください。",
      "s5.tip": "使用しないクッションは、ダイニングチェアや壁際など通行の妨げにならない場所へ置いてご利用ください。",
      "safety.kicker": "SAFETY & CARE",
      "safety.heading": "安全・ご利用上の注意",
      "safety.c1Title": "指挟みにご注意ください",
      "safety.c1Desc": "座面の引き出しや背もたれの折りたたみ時は、フレームやヒンジの隙間に指を挟まないようゆっくり操作してください。お子様だけの操作はお控えください。",
      "safety.c2Title": "周囲の家電・備品への接触注意",
      "safety.c2Desc": "壁掛けテレビ、観葉植物、掃除機、電源コードなどにぶつけないよう、十分なスペースを確保してから移動・展開してください。",
      "safety.c3Title": "ベッド上での飛び跳ね禁止",
      "safety.c3Desc": "フレーム破損やケガの原因となるため、ソファーベッドの上で飛び跳ねたり、端の一点に強い負荷をかけたりしないでください。",
      "safety.c4Title": "寝具のお取り扱い",
      "safety.c4Desc": "快適なご滞在のため、ベッド上での飲食はお控えください。シーツやカバーを汚してしまった場合は、チェックアウト時にお知らせください。",
      "rev.kicker": "OPTIONAL",
      "rev.title": "ベッドからソファーへ戻す手順",
      "rev.s1": "枕・掛け布団・シーツ・敷きパッドをたたみ、テレビ下の元の場所へ戻します。",
      "rev.s2": "フラットになっていた背もたれをゆっくり持ち上げ、垂直な状態まで起こします。",
      "rev.s3": "座面の手前側を少し持ち上げながら奥へスライドさせ、元の位置へ収めます。",
      "rev.s4": "背もたれクッション（3個）と柄・黒クッションを並べて、丸テーブルを戻せば完了です。",
      "rev.note": "※ チェックアウト時にソファーへ戻す必要はありません。",
      "footer.text": "ご滞在を快適にお過ごしいただけますように。ご不明な点がございましたらホストまでお気軽にご連絡ください。",
      "cap.before": "Before：ソファー状態（元の状態）",
      "cap.after": "After：ベッド完成状態",
      "cap.s1": "STEP 1：ソファー上のクッションをすべて外します",
      "cap.s2": "STEP 2：座面の手前側を少し持ち上げて前方へ引き出します",
      "cap.s3Diagram": "STEP 3（図解）：背もたれを前方にゆっくり倒します",
      "cap.s3Photo": "STEP 3（展開後）：2枚のマットが平らに並べばOKです",
      "cap.s4": "STEP 4：テレビの下に用意された布団・敷きパッド・枕のセット",
      "cap.s5": "STEP 5：シーツ・掛け布団・枕・クッションをセットした完成例",
      "alt.sofaBefore": "ソファー状態のダークグレー3人掛けソファー",
      "alt.bedAfter": "シーツと掛け布団、枕をセットしたベッド完成状態",
      "alt.s1": "クッションが乗った状態のソファー",
      "alt.s2": "座面を少し持ち上げて手前に引き出す手順の図解",
      "alt.s3Diagram": "背もたれを前方に倒してフラットにする手順の図解",
      "alt.s3Photo": "フラットに展開されたダークグレーのソファーベッド本体",
      "alt.s4": "テレビ下に折りたたんで用意された敷きパッド・掛け布団・枕のセット",
      "alt.s5": "完成したソファーベッド"
    },
    en: {
      "meta.title": "Sofa Bed Setup Guide | Guest Manual",
      "header.brand": "ROOM GUIDE",
      "hero.eyebrow": "GUEST MANUAL — SOFA BED",
      "hero.title": "Sofa Bed Setup Guide",
      "hero.lead": "Easily convert the sofa into a comfortable double-size bed with no tools required. Use the folded bedding set placed beneath the TV to finish your bed.",
      "spec.timeLabel": "Est. Time",
      "spec.timeVal": "3–5 min",
      "spec.peopleLabel": "Recommended",
      "spec.peopleVal": "1–2 Guests",
      "spec.toolsLabel": "Tools",
      "spec.toolsVal": "None",
      "compare.before": "BEFORE · Sofa",
      "compare.after": "AFTER · Bed Ready",
      "nav.s1": "Prep",
      "nav.s2": "Pull",
      "nav.s3": "Fold",
      "nav.s4": "Bedding",
      "nav.s5": "Finish",
      "steps.kicker": "STEP BY STEP",
      "steps.heading": "How to Set Up (5 Simple Steps)",
      "steps.tapHint": "Tap any photo or diagram to zoom in for a closer look.",
      "chip.photo": "Room Photo",
      "chip.diagram": "Diagram",
      "chip.afterOpen": "Unfolded Base",
      "chip.bedding": "Bedding Location",
      "chip.complete": "Finished Look",
      "label.point": "TIP",
      "label.caution": "CAUTION",
      "s1.tag": "STEP 1 · PREPARATION",
      "s1.title": "Remove all cushions and clear surrounding space",
      "s1.p1": "Take off all cushions from the sofa (3 back cushions, 2 patterned pillows, and 2 black pillows) and set them aside on the dining chairs or out of the way.",
      "s1.p2": "Move the round wooden coffee table aside to leave plenty of clear floor space in front of the sofa.",
      "s1.tip": "Check that there is enough clearance from the TV, potted plant, and vacuum cleaner. If needed, gently adjust the sofa's position or angle before pulling it open.",
      "s2.tag": "STEP 2 · SEAT DECK",
      "s2.title": "Lift slightly and pull the seat straight forward",
      "s2.p1": "Place both hands under the front center edge of the seat, <strong>lift up slightly by a few centimeters</strong>, and pull it smoothly toward you.",
      "s2.p2": "Extend the seat fully until it reaches the stop, revealing the inner base frame behind it.",
      "s2.caution": "Watch your fingers and feet around the lower frame and gaps. Keep the front edge slightly lifted rather than dragging it to avoid scratching the wooden floor.",
      "s3.tag": "STEP 3 · BACKREST",
      "s3.title": "Fold the backrest forward until completely flat",
      "s3.p1": "Hold the top edge of the backrest and <strong>slowly fold it forward</strong> into the open space behind the pulled-out seat.",
      "s3.p2": "Once the backrest rests level beside the seat—forming a flat two-panel bed surface as shown—the frame setup is complete.",
      "s3.caution": "Hold the top edge of the backrest while lowering it to keep your hands clear of the center seam and hinges.",
      "s4.tag": "STEP 4 · BEDDING",
      "s4.title": "Unpack and spread the bedding set under the TV",
      "s4.p1": "Retrieve the neatly folded bedding set stored on the floor beneath the wall-mounted TV (mattress pad, sheet, duvet, and pillows).",
      "s4.p2": "First, spread the <strong>dark gray mattress pad and white sheet</strong> evenly across the entire bed surface.",
      "s4.p3": "Next, unfold the white duvet neatly on top.",
      "s4.tip": "Center the mattress pad over the middle seam between the two sofa panels for a much smoother, more comfortable sleep.",
      "s5.tag": "STEP 5 · COMPLETE",
      "s5.title": "Arrange the pillows & cushions—all done!",
      "s5.p1": "Place two of the dark gray sofa back cushions against the wall as a soft headboard, then place the two white sleeping pillows in front of them.",
      "s5.p2": "Add the decorative black or patterned pillows if you like—your bed is ready. Have a restful stay!",
      "s5.tip": "Any extra cushions you don't need can be stacked neatly on the dining chairs or along the wall so walkways stay clear.",
      "safety.kicker": "SAFETY & CARE",
      "safety.heading": "Safety & Care Notes",
      "safety.c1Title": "Mind Your Fingers",
      "safety.c1Desc": "Move the seat and backrest slowly and keep hands clear of the frame gaps and hinges. Please do not allow young children to operate the mechanism alone.",
      "safety.c2Title": "Watch Surrounding Items",
      "safety.c2Desc": "Make sure you have clear space around the wall-mounted TV, indoor plant, vacuum cleaner, and power cords before shifting or unfolding.",
      "safety.c3Title": "No Jumping on the Bed",
      "safety.c3Desc": "To prevent injury or damage to the folding frame, please refrain from jumping on the bed or placing heavy concentrated weight on the outer edges.",
      "safety.c4Title": "Bedding Care",
      "safety.c4Desc": "Please avoid eating or drinking on the bed. If any accidental spills occur on the linens, kindly let your host know at checkout.",
      "rev.kicker": "OPTIONAL",
      "rev.title": "How to Return to Sofa Mode",
      "rev.s1": "Fold the pillows, duvet, sheet, and mattress pad neatly and place them back beneath the TV.",
      "rev.s2": "Slowly lift the flat backrest upright until it stands vertically again.",
      "rev.s3": "Slightly lift the front edge of the seat and slide it straight back into its closed position.",
      "rev.s4": "Place the 3 back cushions and decorative pillows back on the sofa and return the round coffee table.",
      "rev.note": "Note: There is no need to return the bed to sofa mode at checkout.",
      "footer.text": "Wishing you a relaxing and comfortable stay. Please feel free to message your host if you need any assistance.",
      "cap.before": "Before: Standard sofa position",
      "cap.after": "After: Fully made sofa bed",
      "cap.s1": "STEP 1: Remove all cushions from the sofa",
      "cap.s2": "STEP 2: Lift the front edge slightly and pull the seat straight forward",
      "cap.s3Diagram": "STEP 3 (Diagram): Gently fold the backrest forward into the gap",
      "cap.s3Photo": "STEP 3 (Actual result): Both panels lie flat to form the bed base",
      "cap.s4": "STEP 4: Folded bedding set located beneath the TV",
      "cap.s5": "STEP 5: Finished sofa bed setup example",
      "alt.sofaBefore": "Dark gray 3-seater armless sofa in sofa mode",
      "alt.bedAfter": "Completed sofa bed with white sheets, duvet, pillows, and cushions",
      "alt.s1": "Sofa with back cushions and decorative throw pillows",
      "alt.s2": "Instructional diagram showing how to lift slightly and pull the sofa seat forward",
      "alt.s3Diagram": "Instructional diagram showing how to fold the backrest forward into a flat bed",
      "alt.s3Photo": "Actual dark gray sofa bed unfolded into two flat panels",
      "alt.s4": "Folded mattress pad, white duvet, and pillows stored beneath the wall-mounted TV",
      "alt.s5": "Completed sofa bed ready for sleep"
    },
    ko: {
      "meta.title": "소파베드 조립 가이드 | Sofa Bed Setup Guide",
      "header.brand": "ROOM GUIDE",
      "hero.eyebrow": "GUEST MANUAL — SOFA BED",
      "hero.title": "소파베드<br class=\"sp-only\"> 조립 가이드",
      "hero.lead": "별도의 공구 없이 소파를 더블 사이즈 침대로 간편하게 펼칠 수 있습니다. TV 아래에 준비된 이불 세트를 사용해 편안한 침대를 완성해 보세요.",
      "spec.timeLabel": "소요 시간",
      "spec.timeVal": "약 3~5분",
      "spec.peopleLabel": "권장 인원",
      "spec.peopleVal": "1~2명",
      "spec.toolsLabel": "공구",
      "spec.toolsVal": "불필요",
      "compare.before": "BEFORE · 소파",
      "compare.after": "AFTER · 침대 완성",
      "nav.s1": "준비",
      "nav.s2": "당기기",
      "nav.s3": "펼치기",
      "nav.s4": "이불",
      "nav.s5": "완성",
      "steps.kicker": "STEP BY STEP",
      "steps.heading": "조립 방법 (총 5단계)",
      "steps.tapHint": "사진이나 그림을 탭하면 크게 확대해서 보실 수 있습니다.",
      "chip.photo": "실제 사진",
      "chip.diagram": "조작 안내",
      "chip.afterOpen": "펼친 상태",
      "chip.bedding": "이불 위치",
      "chip.complete": "완성 예시",
      "label.point": "POINT",
      "label.caution": "주의",
      "s1.tag": "STEP 1 · 준비",
      "s1.title": "쿠션을 치우고 주변 공간을 확보해 주세요",
      "s1.p1": "소파 위에 놓인 쿠션(등받이 쿠션 3개, 패턴 쿠션 2개, 검정 쿠션 2개)을 모두 치워 식탁 의자나 통행에 방해되지 않는 곳에 두세요.",
      "s1.p2": "앞쪽에 있는 원형 나무 테이블을 옆으로 옮겨 소파 좌석을 앞으로 당길 수 있는 충분한 공간을 확보해 주세요.",
      "s1.tip": "주변 TV, 화분, 청소기 등에 부딪히지 않도록 공간을 확인해 주세요. 필요에 따라 소파 본체의 방향이나 위치를 살짝 조정한 뒤 펼치면 더욱 편리합니다.",
      "s2.tag": "STEP 2 · 좌석 당기기",
      "s2.title": "좌석 앞쪽을 살짝 들어 올리며 앞으로 당겨 주세요",
      "s2.p1": "좌석 앞쪽 중앙 아래에 양손을 넣고 <strong>몇 센티미터 정도 가볍게 들어 올리면서</strong> 앞으로 똑바로 당겨 주세요.",
      "s2.p2": "안쪽 수납·프레임 부분이 보이고 멈출 때까지 끝까지 당겨 주세요.",
      "s2.caution": "하부 프레임 틈새에 손가락이나 발이 끼지 않도록 주의해 주세요. 바닥 긁힘을 방지하기 위해 끌지 말고 살짝 들어 올리며 움직여 주세요.",
      "s3.tag": "STEP 3 · 등받이 펼치기",
      "s3.title": "등받이를 앞으로 눕혀 평평하게 만들어 주세요",
      "s3.p1": "등받이 윗부분을 잡고 좌석을 당겨 생긴 빈 공간 쪽으로 <strong>천천히 앞으로 눕혀 주세요</strong>.",
      "s3.p2": "좌석과 등받이가 수평으로 나란히 놓여 사진처럼 평평한 침대면이 되면 본체 펼치기는 완료입니다.",
      "s3.caution": "등받이를 내릴 때 중앙 접합부나 경첩(금속 부품)에 손이 끼지 않도록 등받이 위쪽 끝을 잡고 천천히 내려 주세요.",
      "s4.tag": "STEP 4 · 침구 세팅",
      "s4.title": "TV 아래의 이불 세트를 꺼내 깔아 주세요",
      "s4.p1": "TV 아래 바닥에 준비된 침구 세트(매트리스 패드, 시트, 이불, 베개)를 꺼내 주세요.",
      "s4.p2": "먼저 <strong>회색 매트리스 패드와 흰색 시트</strong>를 침대 전체를 덮도록 고르게 펴서 깔아 주세요.",
      "s4.p3": "이어서 흰색 덮는 이불을 그 위에 깔끔하게 펼쳐 주세요.",
      "s4.tip": "매트리스 패드가 소파 중앙의 이음매를 충분히 덮도록 깔아 주시면 배김 없이 훨씬 편안하게 주무실 수 있습니다.",
      "s5.tag": "STEP 5 · 완성",
      "s5.title": "베개와 쿠션을 배치하면 완성입니다",
      "s5.p1": "머리 쪽(벽 쪽)에 소파 등받이 쿠션 2개를 나란히 세워 헤드보드처럼 둔 뒤, 그 앞에 흰색 베개 2개를 놓아 주세요.",
      "s5.p2": "취향에 따라 검정 쿠션과 패턴 쿠션을 함께 놓으면 침대 세팅이 완성됩니다. 편안한 휴식 되시길 바랍니다.",
      "s5.tip": "사용하지 않는 쿠션은 식탁 의자나 벽 쪽 등 통행에 방해되지 않는 곳에 두시면 됩니다.",
      "safety.kicker": "SAFETY & CARE",
      "safety.heading": "안전 및 이용 시 주의사항",
      "safety.c1Title": "손 끼임 주의",
      "safety.c1Desc": "좌석을 당기거나 등받이를 접고 펼 때 프레임 및 경첩 틈새에 손가락이 끼지 않도록 천천히 조작해 주세요. 어린이가 혼자 조작하지 않도록 주의해 주세요.",
      "safety.c2Title": "주변 가전·비품 접촉 주의",
      "safety.c2Desc": "벽걸이 TV, 화분, 청소기, 전원 코드 등에 부딪히지 않도록 충분한 공간을 확보한 뒤 이동 및 전개해 주세요.",
      "safety.c3Title": "침대 위에서 뛰기 금지",
      "safety.c3Desc": "프레임 파손이나 부상의 원인이 될 수 있으므로 소파베드 위에서 뛰거나 가장자리 한곳에 강한 하중을 가하지 말아 주세요.",
      "safety.c4Title": "침구류 취급 안내",
      "safety.c4Desc": "쾌적한 숙박을 위해 침대 위에서의 음식물 섭취는 삼가 주세요. 시트나 커버가 오염된 경우 체크아웃 시 호스트에게 알려 주세요.",
      "rev.kicker": "OPTIONAL",
      "rev.title": "침대에서 소파로 되돌리는 방법",
      "rev.s1": "베개, 이불, 시트, 매트리스 패드를 깔끔하게 접어 TV 아래 원래 자리에 두세요.",
      "rev.s2": "평평하게 누워 있는 등받이를 천천히 들어 올려 수직 상태로 세워 주세요.",
      "rev.s3": "좌석 앞쪽을 살짝 들어 올리면서 안쪽으로 밀어 원래 위치에 맞춰 주세요.",
      "rev.s4": "등받이 쿠션 3개와 패턴·검정 쿠션을 정리해 올리고 원형 테이블을 제자리에 두면 완료입니다.",
      "rev.note": "※ 체크아웃 시 소파 상태로 되돌려 놓으실 필요는 없습니다.",
      "footer.text": "편안하고 즐거운 머무름이 되시길 바랍니다. 궁금한 점이 있으시면 언제든 호스트에게 편하게 문의해 주세요.",
      "cap.before": "Before: 기본 소파 상태",
      "cap.after": "After: 침대 세팅 완료 상태",
      "cap.s1": "STEP 1: 소파 위의 쿠션을 모두 치워 주세요",
      "cap.s2": "STEP 2: 좌석 앞쪽을 살짝 들어 올리며 앞으로 당겨 주세요",
      "cap.s3Diagram": "STEP 3 (그림): 등받이를 앞으로 천천히 눕혀 주세요",
      "cap.s3Photo": "STEP 3 (펼친 후): 두 매트가 평평하게 놓이면 완료입니다",
      "cap.s4": "STEP 4: TV 아래에 준비된 매트리스 패드·이불·베개 세트",
      "cap.s5": "STEP 5: 시트, 이불, 베개, 쿠션을 배치한 완성 예시",
      "alt.sofaBefore": "소파 상태의 다크 그레이 3인용 소파",
      "alt.bedAfter": "시트, 이불, 베개, 쿠션이 세팅된 침대 완성 상태",
      "alt.s1": "쿠션이 놓인 상태의 소파",
      "alt.s2": "좌석을 살짝 들어 올려 앞으로 당기는 조작 그림",
      "alt.s3Diagram": "등받이를 앞으로 눕혀 평평하게 만드는 조작 그림",
      "alt.s3Photo": "평평하게 펼쳐진 다크 그레이 소파베드 본체",
      "alt.s4": "TV 아래에 접혀 준비된 매트리스 패드, 이불, 베개 세트",
      "alt.s5": "세팅이 완료된 소파베드"
    },
    "zh-CN": {
      "meta.title": "沙发床组装指南 | Sofa Bed Setup Guide",
      "header.brand": "ROOM GUIDE",
      "hero.eyebrow": "GUEST MANUAL — SOFA BED",
      "hero.title": "沙发床<br class=\"sp-only\">组装指南",
      "hero.lead": "无需任何工具，即可轻松将沙发展开为双人床。搭配电视下方的被褥套装，快速铺好舒适的床铺。",
      "spec.timeLabel": "预计时间",
      "spec.timeVal": "约 3–5 分钟",
      "spec.peopleLabel": "建议人数",
      "spec.peopleVal": "1–2 人",
      "spec.toolsLabel": "工具",
      "spec.toolsVal": "无需",
      "compare.before": "BEFORE · 沙发状态",
      "compare.after": "AFTER · 床铺完成",
      "nav.s1": "准备",
      "nav.s2": "拉出",
      "nav.s3": "放平",
      "nav.s4": "铺床",
      "nav.s5": "完成",
      "steps.kicker": "STEP BY STEP",
      "steps.heading": "组装步骤（共5步）",
      "steps.tapHint": "点击图片或示意图可放大查看。",
      "chip.photo": "实景照片",
      "chip.diagram": "步骤图示",
      "chip.afterOpen": "展开后状态",
      "chip.bedding": "被褥位置",
      "chip.complete": "完成效果",
      "label.point": "小贴士",
      "label.caution": "注意事项",
      "s1.tag": "STEP 1 · 准备",
      "s1.title": "移开靠垫并留出周围空间",
      "s1.p1": "将沙发上的所有靠垫（3个大靠背垫、2个格子抱枕、2个黑色抱枕）全部取下，暂放在餐椅或不碍事的位置。",
      "s1.p2": "将前方的圆形木茶几移至一旁，在沙发前方留出足够空间以便拉出座面。",
      "s1.tip": "请确认周围留有足够空隙，避免碰到电视、绿植或吸尘器。如有需要，可先稍微调整沙发位置或朝向后再展开。",
      "s2.tag": "STEP 2 · 拉出座面",
      "s2.title": "微抬座面前沿并向前拉出",
      "s2.p1": "双手托住座面前沿中央下方，<strong>轻轻向上抬起几厘米</strong>，同时平稳地笔直向前拉出。",
      "s2.p2": "一直拉到限位处停住即可（此时可看到后方的收纳框与床架结构）。",
      "s2.caution": "拉出时请注意勿将手指或脚夹入底部床架缝隙中。为防止刮花木地板，请微抬移动，切勿硬拖。",
      "s3.tag": "STEP 3 · 放平靠背",
      "s3.title": "将靠背向前放平",
      "s3.p1": "握住靠背上方边缘，顺着拉出座面后空出的空间<strong>缓慢向前放倒</strong>。",
      "s3.p2": "待靠背与座面齐平、呈现如图所示的平整双人床面后，床体展开即完成。",
      "s3.caution": "放倒靠背时请握住顶部边缘缓缓放下，避免手部靠近中央接缝或金属铰链处以防夹伤。",
      "s4.tag": "STEP 4 · 铺设床品",
      "s4.title": "取出电视下方的被褥套装并铺好",
      "s4.p1": "取出放置在电视下方的折叠床品套装（床垫垫、床单、被子和枕头）。",
      "s4.p2": "先将<strong>深灰色床垫垫与白色床单</strong>平铺展开，完整覆盖整个床面。",
      "s4.p3": "再将白色被子平整铺在上方。",
      "s4.tip": "铺设时用床垫垫充分覆盖沙发中央的接缝，能让睡感更加平整舒适。",
      "s5.tag": "STEP 5 · 完成",
      "s5.title": "摆好枕头与靠垫，大功告成",
      "s5.p1": "在床头靠墙一侧并排立放2个沙发靠背垫作为软靠头，前方摆上2个白色枕头。",
      "s5.p2": "您也可以按喜好摆上黑色或格子抱枕，床铺就准备好了。祝您一夜好眠！",
      "s5.tip": "暂时用不到的靠垫可整齐放在餐椅或靠墙处，保持室内通道畅通。",
      "safety.kicker": "SAFETY & CARE",
      "safety.heading": "安全与使用须知",
      "safety.c1Title": "小心夹手",
      "safety.c1Desc": "拉出座面及折放靠背时请缓慢操作，注意避开床架与铰链缝隙，请勿让儿童独自操作。",
      "safety.c2Title": "注意周围家电与物品",
      "safety.c2Desc": "移动或展开前请确认留有足够距离，避免碰撞壁挂电视、绿植、吸尘器或电源线。",
      "safety.c3Title": "禁止在床上跳跃",
      "safety.c3Desc": "为防止床架损坏或发生意外，请勿在沙发床上蹦跳或在边缘单点施加过重压力。",
      "safety.c4Title": "床品爱护提示",
      "safety.c4Desc": "为保持住宿环境整洁，请勿在床上饮食。如不慎弄脏床单或被套，请在退房时告知房东。",
      "rev.kicker": "OPTIONAL",
      "rev.title": "如何将床恢复为沙发状态",
      "rev.s1": "将枕头、被子、床单和床垫垫叠放整齐，放回电视下方原位。",
      "rev.s2": "缓慢抬起放平的靠背，将其竖直立起至原位。",
      "rev.s3": "稍微抬起座面前沿，向内平稳推回闭合位置。",
      "rev.s4": "将3个靠背垫及抱枕摆回沙发，并将圆茶几放回原位即可。",
      "rev.note": "※ 退房时无需将床恢复为沙发状态。",
      "footer.text": "祝您入住愉快、旅途舒心。如有任何疑问，欢迎随时联系房东。",
      "cap.before": "Before：原始沙发状态",
      "cap.after": "After：床铺完成状态",
      "cap.s1": "STEP 1：取下沙发上的所有靠垫与抱枕",
      "cap.s2": "STEP 2：微抬座面前沿并笔直向前拉出",
      "cap.s3Diagram": "STEP 3（图示）：将靠背缓慢向前放平",
      "cap.s3Photo": "STEP 3（展开后）：两块床垫齐平即展开完成",
      "cap.s4": "STEP 4：电视下方准备好的床垫垫、被子与枕头套装",
      "cap.s5": "STEP 5：铺好床单、被子并摆好枕头靠垫的完成效果",
      "alt.sofaBefore": "沙发状态的深灰色三人无扶手沙发",
      "alt.bedAfter": "铺好白色床单、被子、枕头与靠垫的完成状态",
      "alt.s1": "摆有靠垫和抱枕的沙发",
      "alt.s2": "微抬并向前拉出沙发座面的操作示意图",
      "alt.s3Diagram": "将沙发靠背向前放平的操作示意图",
      "alt.s3Photo": "已平展为两块平整床面的深灰色沙发床架",
      "alt.s4": "折叠放置在壁挂电视下方的床品套装",
      "alt.s5": "铺设完成的沙发床"
    },
    "zh-TW": {
      "meta.title": "沙發床組裝指南 | Sofa Bed Setup Guide",
      "header.brand": "ROOM GUIDE",
      "hero.eyebrow": "GUEST MANUAL — SOFA BED",
      "hero.title": "沙發床<br class=\"sp-only\">組裝指南",
      "hero.lead": "無需任何工具，即可輕鬆將沙發展開為雙人床。搭配電視下方的寢具組，快速鋪好舒適的床鋪。",
      "spec.timeLabel": "預計時間",
      "spec.timeVal": "約 3–5 分鐘",
      "spec.peopleLabel": "建議人數",
      "spec.peopleVal": "1–2 人",
      "spec.toolsLabel": "工具",
      "spec.toolsVal": "無需",
      "compare.before": "BEFORE · 沙發狀態",
      "compare.after": "AFTER · 床鋪完成",
      "nav.s1": "準備",
      "nav.s2": "拉出",
      "nav.s3": "放平",
      "nav.s4": "鋪床",
      "nav.s5": "完成",
      "steps.kicker": "STEP BY STEP",
      "steps.heading": "組裝步驟（共5步）",
      "steps.tapHint": "點擊圖片或示意圖可放大檢視。",
      "chip.photo": "實景照片",
      "chip.diagram": "步驟圖示",
      "chip.afterOpen": "展開後狀態",
      "chip.bedding": "寢具位置",
      "chip.complete": "完成效果",
      "label.point": "小提醒",
      "label.caution": "注意事項",
      "s1.tag": "STEP 1 · 準備",
      "s1.title": "移開靠墊並預留周圍空間",
      "s1.p1": "將沙發上的所有靠墊（3個大靠背墊、2個格紋抱枕、2個黑色抱枕）全部取下，暫放於餐椅或不礙事的位置。",
      "s1.p2": "將前方的圓形木茶几移至一旁，在沙發前方留出足夠空間以便拉出座面。",
      "s1.tip": "請確認周圍留有足夠空間，避免碰撞電視、植栽或吸塵器。如有需要，可先微調沙發位置或方向後再展開。",
      "s2.tag": "STEP 2 · 拉出座面",
      "s2.title": "輕抬座面前緣並向前拉出",
      "s2.p1": "雙手托住座面前緣中央下方，<strong>輕輕向上抬起幾公分</strong>，同時平穩地筆直向前拉出。",
      "s2.p2": "拉至限位處停止即可（此時會露出後方的收納框與床架結構）。",
      "s2.caution": "拉出時請留意勿將手指或腳夾入底部床架縫隙。為避免刮傷木地板，請微抬移動，切勿直接拖拉。",
      "s3.tag": "STEP 3 · 放平靠背",
      "s3.title": "將靠背向前放平",
      "s3.p1": "握住靠背上方邊緣，朝座面拉出後空出的空間<strong>緩慢向前放倒</strong>。",
      "s3.p2": "待靠背與座面齊平、呈現如照片所示的平整雙人床面後，床體展開即完成。",
      "s3.caution": "放倒靠背時請握住頂部邊緣緩緩放下，避免手部靠近中央接縫或金屬五金處以免夾傷。",
      "s4.tag": "STEP 4 · 鋪設寢具",
      "s4.title": "取出電視下方的寢具組並鋪好",
      "s4.p1": "取出放置在電視下方的折疊寢具組（薄墊、床單、棉被與枕頭）。",
      "s4.p2": "先將<strong>深灰色薄墊與白色床單</strong>攤開鋪平，完整覆蓋整個床面。",
      "s4.p3": "接著將白色棉被平整鋪在上方。",
      "s4.tip": "鋪設時以薄墊完整覆蓋沙發中央的接縫處，睡起來會更加平整舒適。",
      "s5.tag": "STEP 5 · 完成",
      "s5.title": "擺好枕頭與靠墊即完成",
      "s5.p1": "在床頭靠牆一側並排立放2個沙發靠背墊作為軟靠頭，前方放上2個白色枕頭。",
      "s5.p2": "您也可依喜好擺上黑色或格紋抱枕，床鋪就準備好了。祝您一夜好眠！",
      "s5.tip": "暫時用不到的靠墊可整齊置於餐椅或靠牆處，保持室內動線暢通。",
      "safety.kicker": "SAFETY & CARE",
      "safety.heading": "安全與使用須知",
      "safety.c1Title": "小心夾手",
      "safety.c1Desc": "拉出座面及折放靠背時請緩慢操作，留意避開床架與鉸鏈縫隙，並請勿讓孩童獨自操作。",
      "safety.c2Title": "留意周圍家電與物品",
      "safety.c2Desc": "移動或展開前請確認留有足夠間距，避免碰撞壁掛電視、植栽、吸塵器或電源線。",
      "safety.c3Title": "請勿在床上跳躍",
      "safety.c3Desc": "為避免床架受損或發生危險，請勿在沙發床上跳躍或在邊緣單點施加過重壓力。",
      "safety.c4Title": "寢具愛護提醒",
      "safety.c4Desc": "為維持舒適整潔的住宿環境，請勿在床上飲食。若不慎弄髒床單或被套，請於退房時告知房東。",
      "rev.kicker": "OPTIONAL",
      "rev.title": "如何將床恢復為沙發狀態",
      "rev.s1": "將枕頭、棉被、床單與薄墊摺疊整齊，放回電視下方原位。",
      "rev.s2": "緩慢抬起放平的靠背，將其豎直立起至原本位置。",
      "rev.s3": "稍微抬起座面前緣，向內平穩推回閉合位置。",
      "rev.s4": "將3個靠背墊與抱枕擺回沙發，並把圓茶几移回原位即完成。",
      "rev.note": "※ 退房時無需將床恢復為沙發狀態。",
      "footer.text": "祝您入住愉快、旅途順心。若有任何需要協助之處，歡迎隨時聯繫房東。",
      "cap.before": "Before：原始沙發狀態",
      "cap.after": "After：床鋪完成狀態",
      "cap.s1": "STEP 1：取下沙發上的所有靠墊與抱枕",
      "cap.s2": "STEP 2：輕抬座面前緣並筆直向前拉出",
      "cap.s3Diagram": "STEP 3（圖示）：將靠背緩慢向前放平",
      "cap.s3Photo": "STEP 3（展開後）：兩塊床墊齊平即展開完成",
      "cap.s4": "STEP 4：電視下方準備好的薄墊、棉被與枕頭組",
      "cap.s5": "STEP 5：鋪好床單、棉被並擺好枕頭靠墊的完成效果",
      "alt.sofaBefore": "沙發狀態的深灰色三人無扶手沙發",
      "alt.bedAfter": "鋪好白色床單、棉被、枕頭與靠墊的完成狀態",
      "alt.s1": "擺有靠墊與抱枕的沙發",
      "alt.s2": "輕抬並向前拉出沙發座面的操作示意圖",
      "alt.s3Diagram": "將沙發靠背向前放平的操作示意圖",
      "alt.s3Photo": "已平展為兩塊平整床面的深灰色沙發床架",
      "alt.s4": "摺疊放置在壁掛電視下方的寢具組",
      "alt.s5": "鋪設完成的沙發床"
    }
  };

  function normalizeLang(raw) {
    if (!raw || typeof raw !== "string") return null;
    const code = raw.trim().toLowerCase().replace(/_/g, "-");
    if (code === "ja" || code === "jp" || code.startsWith("ja-")) return "ja";
    if (code === "en" || code.startsWith("en-")) return "en";
    if (code === "ko" || code === "kr" || code.startsWith("ko-")) return "ko";
    if (
      code === "zh-tw" ||
      code === "zh-hk" ||
      code === "zh-mo" ||
      code === "zh-hant" ||
      code.startsWith("zh-hant-") ||
      code === "tw" ||
      code === "hant"
    ) {
      return "zh-TW";
    }
    if (code === "zh" || code.startsWith("zh-") || code === "cn" || code === "hans") {
      return "zh-CN";
    }
    return null;
  }

  function detectBrowserLang() {
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || ""];
    for (const candidate of candidates) {
      const matched = normalizeLang(candidate);
      if (matched) return matched;
    }
    return "en";
  }

  let currentLang = "ja";
  const langButtons = document.querySelectorAll(".lang-btn");

  function applyLanguage(lang, persist = false) {
    const resolved = lang in TRANSLATIONS ? lang : "ja";
    const dict = TRANSLATIONS[resolved];
    currentLang = resolved;
    document.documentElement.lang = HTML_LANG_MAP[resolved] || "ja";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        if (el.tagName === "TITLE") {
          document.title = dict[key];
        } else {
          el.innerHTML = dict[key];
        }
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (key && dict[key] !== undefined) {
        el.setAttribute("alt", dict[key]);
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try {
        localStorage.setItem("sofabed_manual_lang", currentLang);
      } catch (_) {
        // Ignore storage errors in restricted contexts
      }
    }
  }

  // Initialize language: URL ?lang= > saved manual choice > browser auto-detect
  const params = new URLSearchParams(window.location.search);
  const urlLang = normalizeLang(params.get("lang"));
  let savedLang = null;
  try {
    savedLang = normalizeLang(localStorage.getItem("sofabed_manual_lang"));
  } catch (_) {
    savedLang = null;
  }

  if (urlLang) {
    applyLanguage(urlLang, false);
  } else if (savedLang) {
    applyLanguage(savedLang, false);
  } else {
    applyLanguage(detectBrowserLang(), false);
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-lang");
      if (target && target !== currentLang) {
        applyLanguage(target, true);
      }
    });
  });

  // Scroll Progress Bar
  const progressBar = document.getElementById("scrollProgress");
  function updateProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
    progressBar.style.width = `${ratio}%`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Active Step Highlight in Jump Bar
  const stepPills = document.querySelectorAll(".step-pill");
  const stepCards = document.querySelectorAll(".step-card");
  const stepNav = document.querySelector(".step-nav");

  if ("IntersectionObserver" in window && stepCards.length) {
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            stepPills.forEach((pill) => {
              const active = pill.getAttribute("data-step-target") === id;
              pill.classList.toggle("is-current", active);
              if (active && stepNav && stepNav.scrollWidth > stepNav.clientWidth) {
                pill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
              }
            });
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
    );
    stepCards.forEach((card) => stepObserver.observe(card));
  }

  // Subtle Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  let lastTrigger = null;

  function openLightbox(trigger) {
    const src = trigger.getAttribute("data-zoom-src");
    if (!src || !lightbox || !lightboxImg || !lightboxCaption) return;
    const capKey = trigger.getAttribute("data-zoom-caption-key");
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ja;
    const caption = (capKey && dict[capKey]) || "";
    const imgEl = trigger.querySelector("img");

    lightboxImg.src = src;
    lightboxImg.alt = imgEl ? imgEl.alt : caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lastTrigger = trigger;
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.querySelectorAll(".zoom-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
})();

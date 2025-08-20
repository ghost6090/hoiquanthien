'use client'

import { useParams } from 'next/navigation'
import React from 'react'

const lessonContents: Record<string, { title: string, content: React.ReactNode }> = {
  "1": {
    title: "Thiền là gì?",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Thiền là gì?</strong>
        <p>
          <b>Thiền</b> (<i>Meditation</i>) là một phương pháp thực hành tinh thần giúp bạn rèn luyện sự chú ý và nhận thức.
          Thiền không phải là việc làm cho tâm trí trở nên trống rỗng, mà là học cách quan sát những suy nghĩ, cảm xúc và cảm giác trong cơ thể mà không bị chúng cuốn đi.
          Nó giống như việc bạn ngồi bên bờ sông và nhìn dòng nước chảy qua, chứ không phải nhảy xuống và bơi theo dòng nước đó.
          Dù có hàng ngàn suy nghĩ xuất hiện, bạn vẫn giữ vị trí là người quan sát, <b>không phán xét, không bám víu</b>.
        </p>

        <strong className="block mt-6 mb-2">Nguồn gốc và các trường phái Thiền</strong>
        <p>
          Thiền có một lịch sử lâu đời, bắt nguồn từ các nền văn minh cổ đại ở châu Á, đặc biệt là Ấn Độ và Trung Quốc.
          Nó là một phần không thể thiếu trong nhiều truyền thống tâm linh như <b>Phật giáo</b> và <b>Ấn Độ giáo</b>, nhưng ngày nay đã vượt ra khỏi giới hạn tôn giáo để trở thành một công cụ khoa học giúp cải thiện sức khỏe thể chất và tinh thần.
        </p>
        <p>
          Có nhiều trường phái thiền khác nhau, mỗi trường phái có một phương pháp riêng. Một số trường phái phổ biến bao gồm:
        </p>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Thiền Chánh Niệm</b> (<i>Mindfulness Meditation</i>): Đây là phương pháp phổ biến nhất ở phương Tây. Mục tiêu là tập trung vào hiện tại, chú ý đến hơi thở, âm thanh, cảm giác cơ thể mà không phán xét.
          </li>
          <li>
            <b>Thiền Định</b> (<i>Concentration Meditation</i>): Phương pháp này tập trung vào một đối tượng duy nhất (ví dụ: hơi thở, câu thần chú, hoặc một hình ảnh) để đạt được trạng thái tĩnh lặng sâu sắc.
          </li>
          <li>
            <b>Thiền Lòng Từ Bi</b> (<i>Loving-Kindness Meditation</i>): Còn được gọi là Metta, phương pháp này tập trung vào việc nuôi dưỡng tình yêu thương, lòng từ bi, sự vị tha cho bản thân và người khác.
          </li>
          <li>
            <b>Thiền Hành</b> (<i>Walking Meditation</i>): Thực hành chánh niệm khi đi bộ, chú ý vào từng bước chân và chuyển động của cơ thể.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Mục đích và lợi ích của Thiền</strong>
        <p>
          Mục đích của thiền không phải là để trở thành một người hoàn hảo hay đạt được giác ngộ ngay lập tức.
          Thay vào đó, nó mang lại những lợi ích rất thực tế và thiết thực cho cuộc sống hàng ngày, được khoa học chứng minh:
        </p>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Giảm căng thẳng và lo âu:</b> Thiền làm giảm sản xuất hormone căng thẳng cortisol và kích hoạt hệ thần kinh phó giao cảm, giúp cơ thể thư giãn. Khi bạn đối diện với một tình huống căng thẳng, thay vì phản ứng theo cảm xúc, bạn có thể dừng lại, hít thở và đưa ra quyết định bình tĩnh hơn.
          </li>
          <li>
            <b>Tăng cường sự tập trung:</b> Tâm trí con người thường xuyên bị phân tán bởi hàng nghìn suy nghĩ. Thiền giống như việc huấn luyện một chú chó con hiếu động: bạn dạy nó quay trở lại khi nó đi lạc. Mỗi lần bạn đưa sự chú ý trở lại hơi thở, bạn đang củng cố "cơ bắp" tập trung của mình.
          </li>
          <li>
            <b>Cải thiện giấc ngủ:</b> Thiền giúp làm dịu tâm trí, giảm bớt những suy nghĩ miên man trước khi ngủ, từ đó giúp bạn dễ dàng đi vào giấc ngủ hơn và có một giấc ngủ sâu hơn.
          </li>
          <li>
            <b>Nâng cao nhận thức về bản thân:</b> Khi bạn dành thời gian quan sát tâm trí, bạn sẽ hiểu rõ hơn về những thói quen suy nghĩ và cảm xúc của mình. Bạn có thể nhận ra <i>"À, mình thường lo lắng về những điều nhỏ nhặt"</i> hoặc <i>"Mình thường phản ứng gay gắt khi bị chỉ trích"</i>. Sự nhận biết này là bước đầu tiên để thay đổi những hành vi tiêu cực.
          </li>
          <li>
            <b>Tăng cường sức khỏe tổng thể:</b> Các nghiên cứu đã chỉ ra rằng thiền có thể giúp giảm huyết áp, cải thiện hệ thống miễn dịch và thậm chí là giảm đau mạn tính.
          </li>
          <li>
            <b>Nuôi dưỡng lòng từ bi và vị tha:</b> Bằng cách thực hành thiền Lòng Từ Bi, bạn sẽ học cách chấp nhận và yêu thương bản thân, từ đó dễ dàng mở rộng tình cảm đó đến những người xung quanh.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Thiền không phải là gì?</strong>
        <p>
          Để tránh những lầm tưởng phổ biến, điều quan trọng là phải hiểu thiền không phải là:
        </p>
        <ul className="list-disc ml-6">
          <li>
            <b>Làm trống rỗng tâm trí:</b> Đây là lầm tưởng lớn nhất. Mục đích của thiền không phải là để không suy nghĩ gì cả, mà là để học cách quan sát suy nghĩ mà không bị chúng chi phối.
          </li>
          <li>
            <b>Một tôn giáo:</b> Mặc dù thiền có nguồn gốc từ các truyền thống tôn giáo, bản thân nó là một kỹ năng tinh thần có thể được thực hành bởi bất kỳ ai, bất kể niềm tin.
          </li>
          <li>
            <b>Một giải pháp thần kỳ:</b> Thiền là một quá trình. Kết quả không đến sau một đêm mà là sự tích lũy qua những buổi thực hành đều đặn, kiên nhẫn.
          </li>
        </ul>
      </div>
    )
  },
    "2": {
    title: "Tìm một không gian yên tĩnh",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Tìm một không gian yên tĩnh</strong>
        <p>
          Việc tìm kiếm một không gian lý tưởng để thiền giống như việc bạn xây dựng một <b>"ngôi nhà"</b> cho tâm trí mình. Không gian này không cần phải rộng lớn hay quá cầu kỳ, điều quan trọng là nó mang lại cảm giác an toàn và ít bị làm phiền.
        </p>

        <strong className="block mt-6 mb-2">Tại sao cần một không gian yên tĩnh?</strong>
        <p>
          Trong những ngày đầu, tâm trí bạn dễ bị xao nhãng. Một không gian yên tĩnh giúp giảm bớt các tác nhân bên ngoài như tiếng ồn, sự di chuyển hay ánh sáng mạnh, cho phép bạn dễ dàng tập trung vào việc quan sát thế giới nội tâm. Về sau, khi kỹ năng đã vững, bạn có thể thiền ở bất cứ đâu, nhưng ban đầu, việc này là rất cần thiết.
        </p>

        <strong className="block mt-6 mb-2">Cách thiết lập môi trường thiền lý tưởng:</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Chọn một vị trí cố định:</b> Một góc nhỏ trong phòng ngủ, một chiếc ghế gần cửa sổ, hay một góc ban công là những lựa chọn tuyệt vời. Việc thiền ở cùng một nơi mỗi ngày sẽ giúp tâm trí bạn hình thành thói quen và dễ dàng vào trạng thái thiền hơn.
          </li>
          <li>
            <b>Hạn chế tiếng ồn:</b> Nếu không thể hoàn toàn loại bỏ tiếng ồn, bạn có thể sử dụng tai nghe chống ồn hoặc nghe các bản nhạc thiền nhẹ nhàng.
          </li>
          <li>
            <b>Ánh sáng dễ chịu:</b> Tránh ánh sáng quá chói. Ánh sáng tự nhiên vào buổi sáng hoặc ánh sáng dịu nhẹ vào buổi tối là lý tưởng nhất.
          </li>
          <li>
            <b>Giảm thiểu sự phân tâm:</b> Tắt điện thoại, máy tính và thông báo. Báo cho những người xung quanh biết rằng bạn cần một vài phút riêng tư.
          </li>
        </ul>

        <strong className="block text-lg mb-2">Tư thế ngồi cơ bản</strong>
        <p>
          Tư thế ngồi là nền tảng của mọi buổi thiền. Một tư thế đúng giúp bạn duy trì sự tỉnh táo và thoải mái trong suốt quá trình, tránh cảm giác mỏi lưng hay buồn ngủ.
        </p>
        <strong className="block mt-6 mb-2">Nguyên tắc chung:</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Thẳng lưng:</b> Dù ngồi trên gối thiền hay ghế, hãy giữ cho cột sống thẳng một cách tự nhiên. Tưởng tượng có một sợi dây đang kéo nhẹ đỉnh đầu bạn lên cao.
          </li>
          <li>
            <b>Thả lỏng:</b> Vai, tay và cổ cần được thả lỏng hoàn toàn. Hãy hít một hơi thật sâu rồi thở ra từ từ để giải tỏa mọi căng thẳng.
          </li>
          <li>
            <b>Tạo sự vững chãi:</b> Nếu ngồi trên sàn, bạn có thể ngồi kiết già hoặc bán kiết già. Nếu ngồi trên ghế, hãy đảm bảo bàn chân chạm sàn và lưng không tựa vào thành ghế.
          </li>
        </ul>
        <strong className="block mt-6 mb-2">Tại sao phải giữ lưng thẳng?</strong>
        <p>
          Việc giữ lưng thẳng không phải là một quy tắc cứng nhắc, mà là một cách để cơ thể bạn luôn ở trạng thái tỉnh táo. Khi lưng cong, bạn dễ rơi vào trạng thái lẩu bầu, mất tập trung. Ngược lại, lưng thẳng giúp năng lượng lưu thông, tạo sự ổn định cho tâm trí.
        </p>

        <strong className="block text-lg mb-2 mt-6">Hơi thở tự nhiên</strong>
        <p>
          Hơi thở là <b>"cánh cửa"</b> dẫn bạn vào trạng thái thiền. Đây là một đối tượng thiền đơn giản và luôn có sẵn để bạn chú tâm.
        </p>
        <strong className="block mt-6 mb-2">Cách bắt đầu quan sát hơi thở:</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Đừng cố kiểm soát:</b> Hãy hít thở một cách tự nhiên, đừng cố gắng hít sâu hay thở mạnh.
          </li>
          <li>
            <b>Chú ý đến cảm giác:</b> Đặt sự chú ý vào hơi thở tại một điểm trên cơ thể. Đó có thể là đầu mũi (cảm giác không khí đi vào/ra), lồng ngực (cảm giác phồng lên/xẹp xuống) hoặc bụng (cảm giác bụng nở ra/hóp lại).
          </li>
          <li>
            <b>Dùng hơi thở như một neo:</b> Khi tâm trí bạn bị cuốn theo suy nghĩ, hãy nhẹ nhàng đưa sự chú ý trở lại hơi thở của mình. Hãy coi hơi thở như một chiếc neo giữ tâm trí bạn ở lại với hiện tại.
          </li>
        </ul>

        <strong className="block text-lg mb-2 mt-6">Hơi thở bụng</strong>
        <p>
          Thiền hơi thở bụng là một kỹ thuật hít thở sâu, giúp thư giãn hệ thần kinh và làm dịu tâm trí một cách nhanh chóng.
        </p>
        <strong className="block mt-6 mb-2">Cách thực hành:</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Đặt tay lên bụng:</b> Đặt một tay lên bụng, ngay dưới rốn.
          </li>
          <li>
            <b>Hít vào bằng mũi:</b> Hít một hơi thật sâu, cảm nhận bụng phình ra. Bàn tay của bạn sẽ được đẩy lên.
          </li>
          <li>
            <b>Thở ra từ từ:</b> Thở ra chậm rãi, cảm nhận bụng xẹp xuống. Bàn tay của bạn sẽ hạ xuống.
          </li>
          <li>
            <b>Lặp lại:</b> Thực hành hít thở bụng trong vài phút, cảm nhận sự lên xuống nhẹ nhàng của bụng.
          </li>
        </ul>

        <strong className="block text-lg mb-2 mt-6">Buông bỏ suy nghĩ</strong>
        <p>
          Đây là một trong những thử thách lớn nhất đối với người mới bắt đầu. Bạn sẽ thấy tâm trí mình luôn hoạt động, không ngừng sản xuất suy nghĩ. Điều này là hoàn toàn bình thường.
        </p>
        <p>
          <b>Lầm tưởng:</b> Thiền là việc không suy nghĩ.<br />
          <b>Sự thật:</b> Thiền là việc học cách quan sát suy nghĩ.
        </p>
        <strong className="block mt-6 mb-2">Cách thực hành:</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Nhận biết:</b> Khi một suy nghĩ xuất hiện, hãy nhận ra nó. Ví dụ: "Ồ, một suy nghĩ về công việc vừa đến."
          </li>
          <li>
            <b>Không phán xét:</b> Đừng tự trách mình vì đã nghĩ. Hãy nhớ rằng tâm trí suy nghĩ là điều tự nhiên, giống như tim đập.
          </li>
          <li>
            <b>Buông bỏ:</b> Nhẹ nhàng để suy nghĩ đó trôi qua. Tưởng tượng nó như một đám mây trên bầu trời, xuất hiện rồi tan biến.
          </li>
          <li>
            <b>Quay lại với hơi thở:</b> Sau khi buông bỏ suy nghĩ, hãy nhẹ nhàng đưa sự chú ý trở lại hơi thở của mình.
          </li>
        </ul>
      </div>
    )
  },
    "3": {
    title: "Tư thế ngồi cơ bản",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Tư thế ngồi cơ bản</strong>
        <p>
          Tư thế ngồi là nền tảng của mọi buổi thiền. Một tư thế đúng không chỉ giúp bạn duy trì sự tỉnh táo mà còn đảm bảo cơ thể được thoải mái và vững chãi trong suốt quá trình. Mục tiêu không phải là tuân theo một quy tắc cứng nhắc, mà là tạo ra một trạng thái để tâm trí có thể lắng dịu.
        </p>

        <strong className="block mt-6 mb-2">Nguyên tắc chính</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Giữ thẳng cột sống:</b> Đây là nguyên tắc quan trọng nhất. Hãy tưởng tượng có một sợi dây vô hình đang nhẹ nhàng kéo đỉnh đầu bạn lên trên. Điều này giúp năng lượng lưu thông và ngăn bạn rơi vào trạng thái lờ đờ hoặc buồn ngủ. Tuy nhiên, đừng quá gồng mình, hãy giữ lưng thẳng một cách tự nhiên và thả lỏng.
          </li>
          <li>
            <b>Thả lỏng cơ thể:</b> Vai, tay, và cổ cần được thả lỏng hoàn toàn. Bạn có thể hít một hơi thật sâu và thở ra từ từ để giải tỏa mọi căng thẳng. Đặt tay lên đùi, lòng bàn tay ngửa hoặc úp, tùy theo cảm giác thoải mái của bạn.
          </li>
          <li>
            <b>Tạo sự vững chãi:</b> Phần dưới của cơ thể (hông và chân) cần tạo thành một "chân đế" vững chắc. Điều này giúp bạn cảm thấy ổn định và an toàn.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Các tư thế ngồi phổ biến</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Ngồi trên gối thiền hoặc đệm:</b>
            <ul className="list-disc ml-6 mt-2">
              <li>
                <b>Tư thế bán kiết già (Half Lotus):</b> Đặt một chân lên đùi của chân kia. Tư thế này giúp cột sống thẳng một cách tự nhiên.
              </li>
              <li>
                <b>Tư thế kiết già (Full Lotus):</b> Cả hai chân đều đặt lên đùi đối diện. Đây là tư thế vững chãi nhất nhưng chỉ phù hợp với những người có độ dẻo dai tốt.
              </li>
              <li>
                <b>Tư thế xếp bằng đơn giản (Easy Pose):</b> Xếp hai chân chéo nhau. Đây là tư thế dễ thực hiện nhất.
              </li>
            </ul>
          </li>
          <li>
            <b>Ngồi trên ghế:</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Đây là lựa chọn tuyệt vời cho những ai không thể ngồi trên sàn.</li>
              <li>Ngồi thẳng lưng, không tựa vào thành ghế.</li>
              <li>Đặt bàn chân bằng phẳng trên sàn, tạo góc vuông với đầu gối.</li>
            </ul>
          </li>
          <li>
            <b>Ngồi quỳ (Seiza):</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Quỳ gối trên sàn, đặt hông lên gót chân.</li>
              <li>Bạn có thể dùng gối thiền hoặc đệm để lót dưới hông, giúp giảm áp lực lên đầu gối.</li>
            </ul>
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Lời khuyên hữu ích</strong>
        <p>
          Trong quá trình thiền, nếu bạn cảm thấy đau hoặc khó chịu, hãy nhẹ nhàng điều chỉnh tư thế. Việc lắng nghe cơ thể mình là một phần quan trọng của thiền định. Hãy chọn tư thế nào bạn cảm thấy thoải mái nhất để có thể duy trì được sự tập trung mà không bị phân tâm bởi cảm giác vật lý.
        </p>
      </div>
    )
  },
  "4": {
    title: "Hơi thở tự nhiên",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Hơi thở tự nhiên</strong>
        <p>
          Hơi thở tự nhiên là cánh cửa đầu tiên để bạn bước vào thế giới thiền. Đây là một trong những phương pháp nền tảng, đơn giản nhất nhưng cũng hiệu quả nhất, giúp bạn kết nối với khoảnh khắc hiện tại. Điều tuyệt vời của phương pháp này là bạn có thể thực hành ở bất cứ đâu, bất cứ lúc nào, chỉ với một công cụ duy nhất: chính hơi thở của bạn.
        </p>

        <strong className="block mt-6 mb-2">Vì sao Hơi thở tự nhiên lại quan trọng?</strong>
        <p>
          Trong cuộc sống bận rộn, tâm trí chúng ta thường xuyên bay bổng trong quá khứ hoặc lo lắng về tương lai. Chúng ta ít khi thực sự hiện diện trong giây phút này. Hơi thở, ngược lại, luôn luôn ở đây, trong chính cơ thể bạn. Khi bạn quan sát hơi thở, bạn đang neo tâm trí mình về với hiện tại.
        </p>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Là điểm tựa vững chắc:</b> Hơi thở là một đối tượng tự nhiên, luôn có sẵn và không bao giờ phán xét. Khi tâm trí bị xao lãng, việc quay trở lại với hơi thở giống như việc trở về nhà, nơi bạn luôn cảm thấy an toàn và bình yên.
          </li>
          <li>
            <b>Học cách quan sát, không điều khiển:</b> Mục đích của phương pháp này không phải là hít thở sâu hay thay đổi nhịp thở của bạn. Trái lại, nó dạy bạn cách quan sát mọi thứ diễn ra một cách tự nhiên. Bạn chỉ đơn thuần là người xem, chứng kiến hơi thở đi vào, đi ra một cách nhẹ nhàng. Kỹ năng này sẽ giúp bạn đối mặt với những suy nghĩ và cảm xúc tiêu cực trong cuộc sống mà không bị chúng cuốn đi.
          </li>
          <li>
            <b>Xây dựng khả năng tập trung:</b> Thiền hơi thở giống như việc tập thể dục cho tâm trí. Ban đầu, tâm trí sẽ dễ dàng bị phân tán. Nhưng mỗi khi bạn nhận ra điều đó và nhẹ nhàng đưa sự chú ý trở lại hơi thở, bạn đang củng cố "cơ bắp" tập trung của mình. Dần dần, bạn sẽ thấy mình ít bị xao nhãng hơn, làm việc hiệu quả hơn và sống trọn vẹn hơn.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
        <p>
          Hãy dành 10-15 phút để bắt đầu và tìm một nơi yên tĩnh, thoải mái.
        </p>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Tư thế ngồi:</b> Ngồi trên gối, trên ghế, hoặc trên sàn. Giữ lưng thẳng tự nhiên nhưng không quá gồng cứng. Thả lỏng vai, tay và các cơ mặt. Đặt tay lên đùi, lòng bàn tay ngửa hoặc úp tùy ý.
          </li>
          <li>
            <b>Thả lỏng cơ thể:</b> Nhắm mắt lại hoặc nhìn xuống sàn, hít một hơi thật sâu bằng mũi, phình bụng lên, sau đó thở ra từ từ. Lặp lại 2-3 lần để thả lỏng hoàn toàn.
          </li>
          <li>
            <b>Bắt đầu quan sát hơi thở:</b> Tập trung vào cảm giác của hơi thở đi vào và đi ra. Bạn có thể chú ý đến một trong những điểm sau:
            <ul className="list-disc ml-6 mt-2">
              <li>
                <b>Cảm giác ở mũi:</b> Cảm nhận không khí mát khi hít vào và ấm hơn khi thở ra.
              </li>
              <li>
                <b>Sự phồng lên và xẹp xuống của bụng:</b> Cảm nhận bụng bạn phồng lên khi hít vào và xẹp xuống khi thở ra.
              </li>
              <li>
                <b>Nhịp điệu tổng thể:</b> Cảm nhận toàn bộ chu trình hơi thở.
              </li>
            </ul>
          </li>
          <li>
            <b>Khi tâm trí bị xao lãng:</b> Điều này sẽ xảy ra, và đó là điều hoàn toàn bình thường. Khi bạn nhận thấy mình đang suy nghĩ về công việc, kế hoạch ăn tối, hoặc bất cứ điều gì khác, hãy nhẹ nhàng nhận biết suy nghĩ đó. Đừng phán xét hay cố gắng xua đuổi nó. Chỉ đơn giản là nhận ra, rồi đưa sự chú ý của bạn trở lại với hơi thở.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Hơi thở tự nhiên không phải là gì?</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Không phải là một cuộc thi:</b> Không có "thành tích" nào trong thiền. Đừng cố gắng ngồi lâu nhất hay làm cho tâm trí trống rỗng. Mỗi lần bạn đưa sự chú ý trở lại là một thành công.
          </li>
          <li>
            <b>Không phải là sự trốn tránh:</b> Thiền không phải là cách để bạn chạy trốn khỏi những vấn đề của cuộc sống. Ngược lại, nó giúp bạn có đủ bình tĩnh và sáng suốt để đối mặt với chúng một cách hiệu quả hơn.
          </li>
        </ul>
        <p>
          Thiền hơi thở là một món quà bạn dành tặng cho chính mình, giúp bạn tìm thấy sự tĩnh lặng và bình yên ngay trong những bộn bề của cuộc sống. Hãy kiên nhẫn và đều đặn thực hành, và bạn sẽ sớm nhận thấy những thay đổi tích cực.
        </p>
      </div>
    )
  },
  "5":{
    title: "Hơi thở bụng",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Hơi thở bụng</strong>
        <p>
          Hơi thở bụng, hay còn gọi là hơi thở hoành cách mô (<i>diaphragmatic breathing</i>), là một kỹ thuật hít thở sâu và chậm, sử dụng cơ hoành để đưa không khí vào sâu trong phổi. Khác với hơi thở ngực nông thường thấy, hơi thở bụng giúp cơ thể nhận được lượng oxy tối đa, từ đó mang lại cảm giác thư giãn sâu sắc và nhiều lợi ích sức khỏe.
        </p>

        <strong className="block mt-6 mb-2">Lợi ích của Hơi thở bụng</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Giảm căng thẳng và lo âu:</b> Khi bạn hít thở nông, cơ thể sẽ kích hoạt phản ứng "chiến đấu hay bỏ chạy" (<i>fight-or-flight</i>), làm tăng nhịp tim và sản xuất hormone căng thẳng. Ngược lại, hơi thở bụng kích hoạt hệ thần kinh phó giao cảm, giúp làm dịu hệ thần kinh, giảm nhịp tim và huyết áp.
          </li>
          <li>
            <b>Cải thiện chất lượng giấc ngủ:</b> Hơi thở chậm và sâu giúp làm dịu tâm trí, giảm bớt những suy nghĩ miên man trước khi ngủ, tạo điều kiện lý tưởng để bạn dễ dàng đi vào giấc ngủ và có một giấc ngủ sâu hơn.
          </li>
          <li>
            <b>Tăng cường sự tập trung:</b> Bằng cách tập trung vào hơi thở, bạn sẽ rèn luyện được khả năng chú ý và hiện diện trong khoảnh khắc. Điều này giúp bạn làm việc hiệu quả hơn và ít bị xao lãng.
          </li>
          <li>
            <b>Tăng cường sức khỏe hô hấp:</b> Hơi thở bụng giúp tăng cường cơ hoành và các cơ hô hấp khác, cải thiện dung tích phổi và giúp phổi hoạt động hiệu quả hơn.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành Hơi thở bụng</strong>
        <p>Hãy dành 5-10 phút để bắt đầu và tìm một nơi yên tĩnh.</p>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Tìm một tư thế thoải mái:</b>
            <ul className="list-disc ml-6 mt-2">
              <li>
                <b>Ngồi:</b> Ngồi thẳng lưng trên một chiếc ghế, đặt hai bàn chân phẳng trên sàn.
              </li>
              <li>
                <b>Nằm:</b> Nằm ngửa trên sàn hoặc giường, đặt một chiếc gối dưới đầu gối để thoải mái hơn. Đặt một tay lên ngực và tay kia lên bụng, ngay dưới lồng ngực.
              </li>
            </ul>
          </li>
          <li>
            <b>Hít vào bằng mũi:</b> Từ từ hít một hơi thật sâu qua mũi. Cảm nhận bụng bạn phồng lên, đẩy tay đặt trên bụng lên. Tay còn lại trên ngực nên giữ yên hoặc chỉ di chuyển rất ít. Hãy tưởng tượng bạn đang "làm đầy" bụng bằng không khí.
          </li>
          <li>
            <b>Thở ra bằng miệng:</b> Mím môi lại như thổi sáo. Thở ra chậm rãi, từ từ qua miệng. Cảm nhận bụng bạn xẹp xuống. Hãy cố gắng thở ra hết không khí trong phổi.
          </li>
          <li>
            <b>Lặp lại:</b> Thực hành lặp lại chu trình này trong vài phút. Tập trung hoàn toàn vào cảm giác phồng lên và xẹp xuống của bụng. Nếu tâm trí bị xao lãng, hãy nhẹ nhàng đưa sự chú ý trở lại hơi thở.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Lưu ý khi thực hành</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Không cần vội vàng:</b> Hãy hít thở chậm rãi và đều đặn. Nếu bạn cảm thấy chóng mặt, hãy dừng lại và hít thở bình thường một lúc.
          </li>
          <li>
            <b>Thực hành thường xuyên:</b> Giống như bất kỳ kỹ năng nào, hơi thở bụng sẽ trở nên tự nhiên hơn khi bạn luyện tập thường xuyên, mỗi ngày.
          </li>
          <li>
            <b>Tích hợp vào cuộc sống:</b> Khi đã quen, bạn có thể áp dụng kỹ thuật này bất cứ lúc nào cảm thấy căng thẳng, dù là ở văn phòng, trên xe buýt hay trước một cuộc họp quan trọng.
          </li>
        </ul>
        <p>
          Hơi thở bụng không chỉ là một bài tập thư giãn mà còn là một công cụ mạnh mẽ để bạn làm chủ tâm trí và cơ thể, giúp bạn sống bình an và khỏe mạnh hơn.
        </p>
      </div>
    )
  },
  "6": {
    title: "Buông bỏ suy nghĩ",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Buông bỏ suy nghĩ</strong>
        <p>
          Buông bỏ suy nghĩ là một trong những kỹ năng cốt lõi của thiền. Tuy nhiên, nhiều người lầm tưởng rằng buông bỏ có nghĩa là ép buộc tâm trí phải trống rỗng và không suy nghĩ gì cả. Sự thật không phải như vậy. Thay vào đó, nó là việc học cách thay đổi mối quan hệ của bạn với những suy nghĩ, để chúng không còn kiểm soát hay gây ảnh hưởng tiêu cực đến bạn.
        </p>
        <p>
          Hãy tưởng tượng suy nghĩ là những đám mây trôi trên bầu trời. Bạn không thể ngăn chúng xuất hiện, nhưng bạn có thể chọn là người quan sát, ngồi dưới mặt đất và nhìn chúng trôi qua, thay vì cố gắng nắm lấy hay nhảy lên đám mây đó.
        </p>

        <strong className="block mt-6 mb-2">Lợi ích của việc buông bỏ suy nghĩ</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Giảm căng thẳng và lo âu:</b> Khi bạn không còn bám víu vào những suy nghĩ tiêu cực, bạn sẽ giảm bớt gánh nặng tinh thần, từ đó giảm căng thẳng và lo âu.
          </li>
          <li>
            <b>Tăng sự bình tĩnh nội tại:</b> Việc để suy nghĩ trôi đi giúp tâm trí bạn trở nên tĩnh lặng hơn, mang lại cảm giác bình yên ngay cả khi đối mặt với những vấn đề phức tạp.
          </li>
          <li>
            <b>Cải thiện sự tập trung:</b> Khi không bị cuốn theo dòng suy nghĩ miên man, bạn sẽ có khả năng tập trung tốt hơn vào công việc, học tập hay những khoảnh khắc hiện tại.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Cách thực hành Buông bỏ suy nghĩ</strong>
        <p>Đây là một kỹ năng cần sự kiên nhẫn. Bạn có thể thực hành theo các bước đơn giản sau:</p>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Chọn một điểm neo:</b> Bắt đầu bằng cách tập trung vào một điểm cố định, ví dụ như hơi thở tự nhiên. Hãy cảm nhận hơi thở đi vào và đi ra. Đây sẽ là "điểm tựa" để bạn quay về khi tâm trí đi lạc.
          </li>
          <li>
            <b>Ghi nhận suy nghĩ:</b> Trong khi tập trung vào hơi thở, một suy nghĩ sẽ xuất hiện. Đó là điều hoàn toàn bình thường. Thay vì cố gắng xua đuổi nó, hãy nhẹ nhàng ghi nhận sự xuất hiện của nó. Bạn có thể đặt tên cho nó một cách thầm lặng, ví dụ: "lo lắng," "lập kế hoạch," hoặc "kỷ niệm."
          </li>
          <li>
            <b>Để suy nghĩ trôi qua:</b> Sau khi đã ghi nhận, đừng bám víu hay đi sâu vào nội dung của suy nghĩ đó. Hãy tưởng tượng bạn đang đặt suy nghĩ đó lên một chiếc lá và để chiếc lá trôi theo dòng sông. Sau đó, nhẹ nhàng quay trở lại với hơi thở.
          </li>
          <li>
            <b>Kiên nhẫn và lặp lại:</b> Tâm trí bạn sẽ liên tục bị xao lãng. Đừng tự trách mình. Mỗi lần bạn nhận ra mình đã đi lạc và nhẹ nhàng đưa sự chú ý trở lại hơi thở, bạn đang thực sự rèn luyện khả năng buông bỏ. Chính hành động này là trọng tâm của thiền.
          </li>
        </ul>
        <p>
          Thiền buông bỏ không phải là việc chiến đấu với suy nghĩ, mà là việc học cách làm bạn với chúng, quan sát chúng rồi để chúng đi qua một cách tự nhiên. Đó là một quá trình liên tục và đòi hỏi sự kiên nhẫn.
        </p>
        <p>
          Bạn có thể bắt đầu với 5 phút mỗi ngày, tập trung vào hơi thở và thực hành việc ghi nhận rồi buông bỏ.
        </p>
      </div>
    )
  },
  "7": {
    title: "Thiền 5 phút - Tổng hợp và thực hành ngắn",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Thiền 5 phút - Tổng hợp và thực hành ngắn</strong>
        <p>
          Đây là một bài thực hành thiền 5 phút đơn giản, tổng hợp các kỹ thuật mà chúng ta đã tìm hiểu: Hơi thở tự nhiên, Hơi thở bụng và Buông bỏ suy nghĩ. Bạn có thể thực hiện bài thiền này bất cứ lúc nào để làm dịu tâm trí và kết nối với hiện tại.
        </p>

        <strong className="block mt-6 mb-2">Hướng dẫn Thiền 5 phút</strong>
        <p>Hãy đặt hẹn giờ (timer) 5 phút và bắt đầu nhé!</p>

        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Chuẩn bị (Phút 1):</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Tìm một nơi yên tĩnh và ngồi thẳng lưng, thoải mái trên ghế hoặc trên gối thiền. Nếu muốn, bạn cũng có thể nằm xuống.</li>
              <li>Nhẹ nhàng nhắm mắt lại.</li>
              <li>Đặt một tay lên bụng và một tay lên ngực.</li>
            </ul>
          </li>
          <li>
            <b>Bắt đầu với Hơi thở bụng (Phút 2):</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Hít một hơi thật sâu qua mũi, cảm nhận bụng phồng lên và đẩy tay trên bụng lên. Tay trên ngực nên giữ nguyên.</li>
              <li>Thở ra chậm rãi qua miệng, cảm nhận bụng xẹp xuống.</li>
              <li>Lặp lại 3-5 lần để giúp cơ thể và tâm trí thư giãn.</li>
            </ul>
          </li>
          <li>
            <b>Quan sát Hơi thở tự nhiên (Phút 3-4):</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Sau vài hơi thở sâu, hãy để hơi thở trở về nhịp điệu tự nhiên của nó.</li>
              <li>Tháo tay ra khỏi bụng và đặt chúng lên đùi.</li>
              <li>Tập trung vào cảm giác của hơi thở khi nó đi vào và đi ra. Bạn có thể chú ý đến luồng không khí ở mũi, hoặc cảm giác phồng lên và xẹp xuống của bụng. Đừng cố gắng điều khiển hơi thở, chỉ đơn giản là quan sát.</li>
            </ul>
          </li>
          <li>
            <b>Buông bỏ suy nghĩ (Phút 4-5):</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Khi tâm trí bị xao lãng bởi một suy nghĩ, một cảm xúc, hay một âm thanh, hãy nhẹ nhàng ghi nhận nó.</li>
              <li>Bạn có thể thầm nhủ: "À, suy nghĩ đã đến."</li>
              <li>Sau đó, hãy tưởng tượng bạn đang đặt suy nghĩ đó lên một chiếc lá và để nó trôi đi.</li>
              <li>Nhẹ nhàng đưa sự chú ý trở lại với cảm giác của hơi thở. Cứ lặp đi lặp lại quá trình này mỗi khi tâm trí đi lạc.</li>
            </ul>
          </li>
          <li>
            <b>Kết thúc (Phút 5):</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Khi tiếng chuông báo thức vang lên, hãy dành một vài giây để ghi nhận cảm giác hiện tại của bạn.</li>
              <li>Từ từ trở lại với môi trường xung quanh.</li>
              <li>Hít một hơi thật sâu và từ từ mở mắt.</li>
            </ul>
          </li>
        </ul>
        <p>
          Bài tập này giống như một "liều thuốc bổ" cho tâm trí, giúp bạn tái tạo năng lượng và tìm lại sự bình yên ngay giữa những bộn bề của cuộc sống. Hãy cố gắng thực hành đều đặn, dù chỉ 5 phút mỗi ngày, bạn sẽ thấy những thay đổi tích cực.
        </p>
      </div>
    )
  },
  "8": {
    title: "Thiền 10 phút - Đạt mốc 10 phút thiền liên tục",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Thiền 10 phút - Đạt mốc 10 phút thiền liên tục</strong>
        <p>
          Bài thiền này sẽ giúp bạn mở rộng thời gian thiền lên 10 phút, kết hợp các kỹ thuật đã học và tạo ra một trải nghiệm thiền sâu sắc hơn.
        </p>

        <strong className="block mt-6 mb-2">Hướng dẫn Thiền 10 phút</strong>
        <p>Hãy đặt hẹn giờ (timer) 10 phút và bắt đầu nhé!</p>

        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Chuẩn bị (Phút 1):</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Tìm một nơi yên tĩnh và ngồi thẳng lưng, thoải mái trên ghế hoặc trên gối thiền. Nếu muốn, bạn cũng có thể nằm xuống.</li>
              <li>Nhẹ nhàng nhắm mắt lại.</li>
              <li>Đặt một tay lên bụng và một tay lên ngực.</li>
            </ul>
          </li>
          <li>
            <b>Bắt đầu với Hơi thở bụng (Phút 2-3):</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Hít một hơi thật sâu qua mũi, cảm nhận bụng phồng lên và đẩy tay trên bụng lên. Tay trên ngực nên giữ nguyên.</li>
              <li>Thở ra chậm rãi qua miệng, cảm nhận bụng xẹp xuống.</li>
              <li>Lặp lại 3-5 lần để giúp cơ thể và tâm trí thư giãn.</li>
            </ul>
          </li>
          <li>
            <b>Quan sát Hơi thở tự nhiên (Phút 4-6):</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Sau vài hơi thở sâu, hãy để hơi thở trở về nhịp điệu tự nhiên của nó.</li>
              <li>Tháo tay ra khỏi bụng và đặt chúng lên đùi.</li>
              <li>Tập trung vào cảm giác của hơi thở khi nó đi vào và đi ra. Bạn có thể chú ý đến luồng không khí ở mũi, hoặc cảm giác phồng lên và xẹp xuống của bụng. Đừng cố gắng điều khiển hơi thở, chỉ đơn giản là quan sát.</li>
            </ul>
          </li>
          <li>
            <b>Buông bỏ suy nghĩ (Phút 7-9):</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Khi tâm trí bị xao lãng bởi một suy nghĩ, một cảm xúc, hay một âm thanh, hãy nhẹ nhàng ghi nhận nó.</li>
              <li>Bạn có thể thầm nhủ: "À, suy nghĩ đã đến."</li>
              <li>Sau đó, hãy tưởng tượng bạn đang đặt suy nghĩ đó lên một chiếc lá và để nó trôi đi.</li>
              <li>Nhẹ nhàng đưa sự chú ý trở lại với cảm giác của hơi thở. Cứ lặp đi lặp lại quá trình này mỗi khi tâm trí đi lạc.</li>
            </ul>
          </li>
          <li>
            <b>Kết thúc (Phút 10):</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Khi tiếng chuông báo thức vang lên, hãy dành một vài giây để ghi nhận cảm giác hiện tại của bạn.</li>
              <li>Từ từ trở lại với môi trường xung quanh.</li>
              <li>Hít một hơi thật sâu và từ từ mở mắt.</li>
            </ul>
          </li>
        </ul>
        <p>
          Bài tập này giúp bạn củng cố thói quen thiền và mở rộng thời gian thực hành. Hãy cố gắng thực hiện bài thiền này hàng ngày để đạt được sự bình an và tập trung trong cuộc sống.
        </p>
      </div>
    )
  },
    "9": {
    title: "Thiền với âm thanh - Lắng nghe các âm thanh mà không phán xét",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Thiền với âm thanh - Lắng nghe các âm thanh mà không phán xét</strong>
        <p>
          Thiền với âm thanh là một kỹ thuật chánh niệm giúp bạn rèn luyện sự chú ý bằng cách lắng nghe những âm thanh xung quanh một cách có ý thức. Thay vì cố gắng làm cho tâm trí trở nên trống rỗng hay tập trung vào bên trong, bạn sẽ hướng sự chú ý ra thế giới bên ngoài, lắng nghe tất cả những gì bạn có thể nghe được, mà không phán xét.
        </p>
        <p>
          Điều này khác với cách nghe thông thường của chúng ta. Khi nghe, chúng ta thường tự động dán nhãn: "Tiếng này hay," "Tiếng này ồn ào quá," "Mình ghét tiếng xe cộ." Thiền với âm thanh dạy bạn cách lắng nghe như một người quan sát trung lập. Giống như bạn đang ngồi trong một phòng hòa nhạc và lắng nghe mọi loại âm thanh, từ tiếng vĩ cầm du dương đến tiếng trống dồn dập, bạn chỉ lắng nghe, không phản ứng.
        </p>

        <strong className="block mt-6 mb-2">Lợi ích của việc Thiền với âm thanh</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Tiếp đất ở hiện tại:</b> Âm thanh luôn diễn ra trong khoảnh khắc hiện tại. Việc lắng nghe giúp bạn kéo tâm trí đang mơ màng về quá khứ hay lo lắng về tương lai trở lại giây phút này.
          </li>
          <li>
            <b>Cải thiện khả năng không phán xét:</b> Kỹ năng này không chỉ áp dụng cho âm thanh mà còn cho suy nghĩ và cảm xúc của bạn. Bạn học cách chấp nhận mọi thứ như chúng vốn có, mà không cần phải dán nhãn hay phản ứng.
          </li>
          <li>
            <b>Mở rộng nhận thức:</b> Bạn sẽ bắt đầu nhận ra những âm thanh mà trước đây bạn chưa từng để ý, từ tiếng gió khẽ lay lá cây cho đến tiếng gõ phím nhẹ nhàng, từ đó giúp cuộc sống trở nên phong phú hơn.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Chuẩn bị:</b> Tìm một nơi thoải mái để ngồi. Không nhất thiết phải là một nơi quá yên tĩnh. Tiếng ồn xung quanh cũng chính là đối tượng để bạn thực hành. Nhắm mắt lại và thả lỏng cơ thể.
          </li>
          <li>
            <b>Bắt đầu với hơi thở:</b> Hít vào một hơi thật sâu qua mũi, thở ra chậm rãi. Lặp lại 2-3 lần để làm dịu tâm trí và cơ thể.
          </li>
          <li>
            <b>Mở rộng sự chú ý:</b> Sau đó, hãy nhẹ nhàng mở rộng sự chú ý của bạn ra xung quanh, lắng nghe mọi âm thanh có mặt trong không gian. Có thể là tiếng xe cộ, tiếng chim hót, tiếng điều hòa, hoặc bất cứ âm thanh nào xuất hiện.
          </li>
          <li>
            <b>Lắng nghe mà không dán nhãn:</b> Đây là bước quan trọng nhất. Khi bạn nghe thấy một âm thanh, hãy cố gắng không đặt tên hay phán xét nó. Thay vì nghĩ "Đó là tiếng chuông điện thoại thật ồn," hãy lắng nghe nó như một hiện tượng âm thanh thuần túy.
          </li>
          <li>
            <b>Cảm nhận những đặc tính của âm thanh:</b> Nó cao hay thấp? To hay nhỏ? Liên tục hay ngắt quãng? Gần hay xa? Hãy xem nó như một luồng dữ liệu thô mà không cần phân tích hay bình luận.
          </li>
          <li>
            <b>Quay trở lại khi bị xao lãng:</b> Chắc chắn tâm trí bạn sẽ bị cuốn vào một suy nghĩ hay một cảm xúc tiêu cực về âm thanh. Khi điều đó xảy ra, hãy nhẹ nhàng ghi nhận nó và đưa sự chú ý quay trở lại với âm thanh.
          </li>
        </ul>
        <p>
          Thiền với âm thanh dạy bạn cách đối diện với thế giới xung quanh một cách trực tiếp hơn, ít bị ảnh hưởng bởi những đánh giá và cảm xúc của bản thân. Bạn đã sẵn sàng để thử chưa?
        </p>
      </div>
    )
  },
  "10": {
    title: "Tập trung vào một điểm - Hướng sự chú ý vào một điểm trên cơ thể",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Tập trung vào một điểm - Hướng sự chú ý vào một điểm trên cơ thể</strong>
        <p>
          Sau khi đã làm quen với việc quan sát hơi thở và những cảm giác chung, bạn có thể tiến thêm một bước với kỹ thuật tập trung vào một điểm. Đây là một phương pháp thiền định (<i>concentration meditation</i>) mạnh mẽ, giúp rèn luyện khả năng duy trì sự tập trung của tâm trí vào một đối tượng duy nhất, thay vì để nó chạy nhảy từ suy nghĩ này sang suy nghĩ khác.
        </p>
        <p>
          Mục đích không phải là để trống rỗng tâm trí, mà là để củng cố "cơ bắp" tập trung, giúp tâm trí bạn trở nên ổn định và ít bị phân tán hơn.
        </p>

        <strong className="block mt-6 mb-2">Lợi ích của việc Tập trung vào một điểm</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Tăng cường khả năng tập trung:</b> Đây là bài tập trực tiếp nhất để cải thiện sự chú ý. Bạn sẽ thấy mình làm việc hiệu quả hơn, dễ dàng tập trung vào các nhiệm vụ phức tạp hơn trong cuộc sống hàng ngày.
          </li>
          <li>
            <b>Tạo ra sự tĩnh lặng sâu sắc:</b> Khi tâm trí được giữ chặt trên một đối tượng, những suy nghĩ miên man sẽ giảm dần, mang lại cảm giác bình yên và tĩnh tại sâu bên trong.
          </li>
          <li>
            <b>Làm nền tảng cho sự bình an:</b> Sự ổn định của tâm trí là chìa khóa để đối phó với những tình huống căng thẳng. Khi bạn có khả năng tập trung tốt, bạn sẽ không còn dễ dàng bị cuốn theo cảm xúc tiêu cực.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
        <p>Hãy dành 5-10 phút cho bài tập này.</p>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Chuẩn bị:</b> Ngồi thẳng lưng trên ghế hoặc trên gối, thả lỏng vai và tay. Nhẹ nhàng khép mắt lại.
          </li>
          <li>
            <b>Chọn điểm tập trung:</b> Hãy chọn một điểm trên cơ thể bạn để làm đối tượng. Vị trí lý tưởng nhất là vùng da nhỏ ngay dưới mũi, nơi bạn cảm nhận hơi thở đi vào và đi ra.
          </li>
          <li>
            <b>Hướng sự chú ý vào điểm đó:</b> Thay vì theo dõi hơi thở từ đầu đến cuối (như Thiền Hơi Thở tự nhiên), giờ đây, bạn chỉ tập trung toàn bộ nhận thức vào một điểm duy nhất đó.
            <ul className="list-disc ml-6 mt-2">
              <li>Chú ý đến cảm giác không khí đi vào và đi ra.</li>
              <li>Bạn có thể cảm nhận hơi ấm hoặc hơi mát.</li>
              <li>Bạn có thể cảm thấy hơi thở chạm vào điểm đó như thế nào.</li>
            </ul>
          </li>
          <li>
            <b>Khi tâm trí đi lạc:</b> Điều này chắc chắn sẽ xảy ra. Bạn sẽ nhận ra mình đang nghĩ về một công việc, một người bạn, hoặc bất kỳ điều gì khác. Đó là một phần bình thường của quá trình.
          </li>
          <li>
            <b>Nhẹ nhàng đưa sự chú ý quay lại:</b> Mỗi khi bạn nhận ra tâm trí đã đi lạc, hãy nhẹ nhàng, không phán xét, đưa sự chú ý trở lại điểm tập trung. Chính hành động này là trọng tâm của bài thực hành. Mỗi lần bạn làm điều này, bạn đang rèn luyện cơ bắp tinh thần của mình.
          </li>
        </ul>
        <p>
          Thiền tập trung vào một điểm không phải là một cuộc chiến. Đây là một quá trình rèn luyện, và sự kiên nhẫn là chìa khóa.
        </p>
      </div>
    )
  },
  "11": {
    title: "Thiền lòng biết ơn - Cảm nhận và trân trọng những điều tốt đẹp",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Thiền lòng biết ơn - Cảm nhận và trân trọng những điều tốt đẹp</strong>
        <p>
          Thiền lòng biết ơn là một kỹ thuật thiền mạnh mẽ, tập trung vào việc khơi dậy và nuôi dưỡng cảm giác biết ơn trong tâm trí và trái tim. Đây không chỉ là việc suy nghĩ về những điều tốt đẹp, mà là việc thực sự cảm nhận và trân trọng chúng một cách sâu sắc.
        </p>
        <p>
          Thiền biết ơn giúp bạn thay đổi góc nhìn từ những gì bạn thiếu sang những gì bạn đang có. Nó giống như việc tưới nước cho một khu vườn: khi bạn tưới những hạt giống biết ơn, chúng sẽ lớn lên và lan tỏa sự bình yên, niềm vui khắp cuộc sống của bạn.
        </p>

        <strong className="block mt-6 mb-2">Lợi ích của Thiền lòng biết ơn</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Chuyển đổi tâm trạng:</b> Đây là liều thuốc giải độc hiệu quả cho những suy nghĩ tiêu cực, lo âu và phàn nàn. Khi bạn tập trung vào những điều tốt đẹp, bạn sẽ có ít chỗ hơn cho những điều không hay.
          </li>
          <li>
            <b>Cải thiện sức khỏe tinh thần:</b> Các nghiên cứu đã chỉ ra rằng việc thực hành lòng biết ơn thường xuyên có thể giúp giảm mức độ căng thẳng, lo âu và thậm chí là các triệu chứng trầm cảm.
          </li>
          <li>
            <b>Tăng cường các mối quan hệ:</b> Bằng cách trân trọng những người xung quanh, từ người thân đến bạn bè và đồng nghiệp, bạn sẽ xây dựng được những mối quan hệ bền chặt và ý nghĩa hơn.
          </li>
          <li>
            <b>Tăng cảm giác hạnh phúc:</b> Khi bạn ý thức hơn về những điều tốt đẹp, dù là nhỏ nhặt, bạn sẽ trải nghiệm nhiều niềm vui và sự thỏa mãn hơn trong cuộc sống hàng ngày.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
        <p>Hãy dành 5-10 phút cho bài tập này.</p>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Chuẩn bị:</b> Tìm một nơi yên tĩnh và ngồi thẳng lưng, thoải mái. Nhẹ nhàng khép mắt lại và hít một vài hơi thở sâu để làm dịu tâm trí.
          </li>
          <li>
            <b>Khơi dậy cảm giác biết ơn:</b> Bắt đầu bằng cách nghĩ về một hoặc hai điều mà bạn cảm thấy biết ơn sâu sắc. Đó có thể là những điều lớn lao (sức khỏe, gia đình) hoặc những điều nhỏ nhặt (một tách cà phê buổi sáng, ánh nắng mặt trời chiếu qua cửa sổ, một giấc ngủ ngon).
          </li>
          <li>
            <b>Cảm nhận lòng biết ơn:</b> Đây là bước quan trọng nhất. Thay vì chỉ nghĩ về nó, hãy thực sự cảm nhận lòng biết ơn trong cơ thể bạn. Có thể bạn sẽ cảm thấy một sự ấm áp ở lồng ngực, một nụ cười nhẹ trên môi, hoặc một cảm giác bình yên lan tỏa. Hãy dành một chút thời gian để đắm mình trong cảm giác đó.
          </li>
          <li>
            <b>Mở rộng lòng biết ơn:</b> Từ từ mở rộng vòng tròn biết ơn. Nghĩ đến những người đã giúp đỡ bạn, những người bạn yêu thương. Dành một vài giây để thầm cảm ơn họ trong tâm trí.
          </li>
          <li>
            <b>Quay lại khi bị xao lãng:</b> Nếu tâm trí bạn bị cuốn vào những suy nghĩ tiêu cực hoặc những lo lắng, hãy nhẹ nhàng ghi nhận nó và đưa sự chú ý trở lại với cảm giác biết ơn đang có trong bạn.
          </li>
        </ul>
        <p>
          Thiền lòng biết ơn là một công cụ mạnh mẽ để thay đổi nội tại của bạn. Khi bạn rèn luyện sự biết ơn mỗi ngày, bạn đang tạo ra một thói quen tích cực cho tâm trí và trái tim.
        </p>
      </div>      // ...existing code...
    )
  },
  "12": {
    title: "Thiền chánh niệm - Sống trọn vẹn từng khoảnh khắc",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Thiền chánh niệm - Sống trọn vẹn từng khoảnh khắc</strong>
        <p>
          Thiền chánh niệm là một phương pháp thiền tập trung vào việc nâng cao nhận thức về hiện tại. Thay vì lo lắng về quá khứ hay tương lai, bạn sẽ học cách sống trọn vẹn trong từng khoảnh khắc.
        </p>
        <p>
          Bằng cách thực hành thiền chánh niệm, bạn sẽ phát triển khả năng quan sát suy nghĩ và cảm xúc của mình mà không phán xét. Điều này giúp bạn giảm căng thẳng, lo âu và tìm thấy sự bình an nội tại.
        </p>

        <strong className="block mt-6 mb-2">Lợi ích của Thiền chánh niệm</strong>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Tăng cường sự tập trung:</b> Thiền chánh niệm giúp bạn rèn luyện khả năng tập trung vào hiện tại, từ đó cải thiện hiệu suất làm việc và học tập.
          </li>
          <li>
            <b>Giảm căng thẳng và lo âu:</b> Bằng cách chú ý đến hơi thở và cơ thể, bạn sẽ học cách quản lý cảm xúc và giảm bớt căng thẳng.
          </li>
          <li>
            <b>Cải thiện sức khỏe tâm thần:</b> Nhiều nghiên cứu đã chỉ ra rằng thiền chánh niệm có thể giúp giảm triệu chứng trầm cảm và lo âu.
          </li>
          <li>
            <b>Tăng cường sự tự nhận thức:</b> Thiền chánh niệm giúp bạn hiểu rõ hơn về bản thân, từ đó phát triển lòng từ bi và sự chấp nhận.
          </li>
        </ul>

        <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
        <p>Hãy dành 5-10 phút cho bài tập này.</p>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Chuẩn bị:</b> Tìm một nơi yên tĩnh và ngồi thẳng lưng, thoải mái. Nhẹ nhàng khép mắt lại và hít một vài hơi thở sâu để làm dịu tâm trí.
          </li>
          <li>
            <b>Chú ý đến hơi thở:</b> Bắt đầu bằng cách tập trung vào hơi thở của bạn. Hãy cảm nhận không khí đi vào và ra khỏi cơ thể.
          </li>
          <li>
            <b>Quan sát suy nghĩ:</b> Khi suy nghĩ xuất hiện, hãy nhẹ nhàng ghi nhận chúng mà không phán xét. Hãy để chúng trôi qua như những đám mây trên bầu trời.
          </li>
          <li>
            <b>Quay lại với hơi thở:</b> Nếu tâm trí bạn bị cuốn vào những suy nghĩ khác, hãy nhẹ nhàng đưa sự chú ý trở lại với hơi thở.
          </li>
        </ul>
        <p>
          Thiền chánh niệm là một công cụ mạnh mẽ để sống trọn vẹn trong hiện tại. Khi bạn thực hành thường xuyên, bạn sẽ cảm nhận được sự bình an và hạnh phúc trong cuộc sống hàng ngày.
        </p>
      </div>
    )
  },
  "13": {
    title: "Thư giãn vai và cổ - Sử dụng thiền để thả lỏng các cơ căng thẳng",
    content: (
      <div className="text-justify leading-relaxed">
        <strong className="block text-lg mb-2">Thư giãn vai và cổ - Sử dụng thiền để thả lỏng các cơ căng thẳng</strong>
        <p>
          Sau một ngày dài, vai và cổ thường là hai bộ phận phải gánh chịu nhiều căng thẳng nhất. Thiền không chỉ giúp bạn thư giãn tâm trí mà còn là một công cụ mạnh mẽ để sử dụng ý thức làm tan biến những căng thẳng thể chất tích tụ trong cơ thể.
        </p>
        <p>
          Phương pháp này dạy bạn cách lắng nghe cơ thể mình, nhận biết những vùng đang bị căng cứng, và sau đó chủ động "hướng dẫn" chúng buông lỏng một cách nhẹ nhàng.
        </p>

        <strong className="block mt-6 mb-2">Lợi ích của Thiền Thư giãn Vai và Cổ</strong>
        <ul className="list-disc ml-6 mb-4">
          <li><b>Giảm đau nhức:</b> Trực tiếp giải quyết các cơn đau do căng cơ mãn tính ở vai, gáy và cổ.</li>
          <li><b>Hạ thấp mức độ căng thẳng:</b> Khi cơ thể được thư giãn, nó sẽ gửi tín hiệu đến não bộ để giảm sản xuất hormone căng thẳng, tạo ra một vòng lặp tích cực.</li>
          <li><b>Cải thiện tư thế:</b> Khi các cơ được thả lỏng, bạn sẽ dễ dàng giữ thẳng lưng và duy trì một tư thế tốt hơn mà không cần phải gồng mình.</li>
          <li><b>Tăng cường nhận thức cơ thể:</b> Giúp bạn nhạy cảm hơn với những dấu hiệu sớm của căng thẳng, từ đó có thể xử lý chúng trước khi chúng trở nên nghiêm trọng.</li>
        </ul>

        <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
        <p>Hãy dành 5-10 phút cho bài tập này.</p>
        <ul className="list-disc ml-6 mb-4">
          <li>
            <b>Tìm tư thế thoải mái:</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Ngồi trên ghế với lưng thẳng, có điểm tựa.</li>
              <li>Đặt hai bàn tay lên đùi, lòng bàn tay hướng lên hoặc úp xuống.</li>
              <li>Nhẹ nhàng khép mắt lại.</li>
            </ul>
          </li>
          <li>
            <b>Bắt đầu với hơi thở sâu:</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Hít một hơi thật sâu qua mũi, phình bụng lên.</li>
              <li>Thở ra chậm rãi qua miệng, cảm nhận mọi căng thẳng đang được giải phóng. Lặp lại 3-5 lần.</li>
              <li>Hãy tưởng tượng bạn đang hít vào sự bình yên và thở ra sự mệt mỏi.</li>
            </ul>
          </li>
          <li>
            <b>Hướng sự chú ý đến vai:</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Bây giờ, hãy đưa toàn bộ sự chú ý của bạn lên vùng vai.</li>
              <li><b>Nhận biết:</b> Lắng nghe cảm giác của chúng. Bạn có cảm thấy nặng nề, căng cứng, hay đau nhức không? Đừng phán xét, chỉ đơn thuần là ghi nhận.</li>
              <li><b>Thả lỏng:</b> Khi bạn hít vào, hãy hướng luồng khí đến hai bờ vai. Khi bạn thở ra, hãy tưởng tượng mọi căng thẳng, như một dòng nước, đang tan chảy và chảy xuống qua tay bạn. Cảm nhận vai bạn đang dần dần buông lỏng.</li>
            </ul>
          </li>
          <li>
            <b>Di chuyển sự chú ý đến cổ:</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Sau khi đã cảm nhận sự thư giãn ở vai, nhẹ nhàng di chuyển sự chú ý lên vùng cổ.</li>
              <li><b>Nhận biết:</b> Quan sát những cảm giác ở cổ và gáy. Có bất kỳ sự căng cứng nào không?</li>
              <li><b>Thả lỏng:</b> Khi hít vào, đưa ý thức đến vùng cổ. Khi thở ra, hãy tưởng tượng mọi sự cứng nhắc đang được thả lỏng.</li>
            </ul>
          </li>
          <li>
            <b>Kết thúc:</b>
            <ul className="list-disc ml-6 mt-2">
              <li>Sau vài phút thực hành, hãy hít một hơi thật sâu và cảm nhận sự nhẹ nhõm, thư giãn ở vai và cổ.</li>
              <li>Từ từ trở lại với môi trường xung quanh, cảm nhận cơ thể bạn đang bình an hơn.</li>
            </ul>
          </li>
        </ul>
        <p>
          Thực hành thiền này không chỉ giúp bạn giải tỏa căng thẳng sau một ngày dài, mà còn giúp bạn hiểu rõ hơn về mối liên hệ chặt chẽ giữa tâm trí và cơ thể. Hãy cố gắng thực hiện nó mỗi khi bạn cảm thấy cần.
        </p>
      </div>
    )
  },
    // ...existing code...
    "14": {
      title: "Thiền 7 phút - Đi sâu hơn vào sự tĩnh lặng",
      content: (
        <div className="text-justify leading-relaxed">
          <strong className="block text-lg mb-2">Thiền 7 phút - Đi sâu hơn vào sự tĩnh lặng</strong>
          <p>
            Nếu bạn đã quen với bài thiền 5 phút, việc tăng thời gian lên 7 phút là một bước tiến tuyệt vời. Chỉ cần thêm vài phút, bạn sẽ có cơ hội đi sâu hơn vào sự tĩnh lặng và cảm nhận rõ hơn những lợi ích của việc thực hành đều đặn.
          </p>
          <p>
            Bài thiền 7 phút này vẫn sử dụng các kỹ thuật nền tảng: Hơi thở bụng, quan sát Hơi thở tự nhiên và Buông bỏ suy nghĩ.
          </p>
  
          <strong className="block mt-6 mb-2">Hướng dẫn Thiền 7 phút</strong>
          <p>Hãy đặt hẹn giờ (timer) 7 phút và bắt đầu nhé!</p>
  
          <ul className="list-disc ml-6 mb-4">
            <li>
              <b>Chuẩn bị (Phút 1):</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Tìm một nơi yên tĩnh và ngồi thẳng lưng, thoải mái trên ghế hoặc trên gối thiền. Bạn cũng có thể nằm xuống nếu muốn.</li>
                <li>Nhẹ nhàng nhắm mắt lại.</li>
                <li>Đặt một tay lên bụng và một tay lên ngực để cảm nhận hơi thở rõ hơn.</li>
              </ul>
            </li>
            <li>
              <b>Hít thở bụng sâu (Phút 2-3):</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Hít một hơi thật sâu qua mũi, cảm nhận bụng phồng lên và đẩy tay trên bụng lên.</li>
                <li>Thở ra chậm rãi qua miệng, cảm nhận bụng xẹp xuống.</li>
                <li>Hãy lặp lại chu trình này trong khoảng một phút, tập trung hoàn toàn vào chuyển động của bụng. Điều này giúp làm dịu hệ thần kinh và chuẩn bị cho tâm trí.</li>
              </ul>
            </li>
            <li>
              <b>Quan sát Hơi thở tự nhiên (Phút 3-6):</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Sau khi đã quen với nhịp điệu của hơi thở bụng, hãy để hơi thở trở về nhịp điệu tự nhiên của nó.</li>
                <li>Thả tay xuống đùi.</li>
                <li>Hướng toàn bộ sự chú ý vào cảm giác của hơi thở khi nó đi vào và đi ra.</li>
                <li>Bạn có thể tập trung vào một điểm cố định, ví dụ như cánh mũi, để cảm nhận luồng không khí, hoặc cảm nhận sự phồng lên và xẹp xuống nhẹ nhàng của bụng.</li>
              </ul>
            </li>
            <li>
              <b>Buông bỏ suy nghĩ (Phút 6-7):</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Đây là lúc bạn thực hành kỹ năng buông bỏ. Khi tâm trí bị xao lãng bởi một suy nghĩ, một cảm xúc, hay một âm thanh, hãy nhẹ nhàng ghi nhận nó.</li>
                <li>Hãy xem nó như một đám mây trôi qua trên bầu trời. Bạn không cần phải nắm lấy nó hay đi theo nó.</li>
                <li>Nhẹ nhàng đưa sự chú ý trở lại với hơi thở. Cứ lặp đi lặp lại quá trình này mỗi khi tâm trí đi lạc. Hãy nhớ rằng đây là phần quan trọng nhất của bài tập.</li>
              </ul>
            </li>
            <li>
              <b>Kết thúc (Phút 7):</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Khi tiếng chuông báo thức vang lên, hãy dành một vài giây để ghi nhận cảm giác hiện tại của bạn.</li>
                <li>Từ từ trở lại với môi trường xung quanh.</li>
                <li>Hít một hơi thật sâu và từ từ mở mắt. Cảm nhận sự tĩnh lặng và bình yên bên trong.</li>
              </ul>
            </li>
          </ul>
          <p>
            Chúc bạn có một buổi thực hành thật hiệu quả. Khi bạn đã quen với bài thiền 7 phút, bạn có thể dễ dàng tăng thời gian lên 10 hoặc 15 phút.
          </p>
        </div>
      )
    },
    // ...existing code...
    "15": {
      title: "Thiền buông thư toàn thân - Thả lỏng và tái tạo năng lượng",
      content: (
        <div className="text-justify leading-relaxed">
          <strong className="block text-lg mb-2">Thiền buông thư toàn thân - Thả lỏng và tái tạo năng lượng</strong>
          <p>
            Thiền buông thư toàn thân là một phương pháp giúp bạn thả lỏng từng bộ phận trên cơ thể, giải phóng căng thẳng và tái tạo năng lượng. Đây là bài thiền lý tưởng để thực hiện vào cuối ngày hoặc bất cứ khi nào bạn cảm thấy mệt mỏi, căng cứng.
          </p>
          <p>
            Bằng cách hướng sự chú ý lần lượt đến từng vùng cơ thể và chủ động thả lỏng, bạn sẽ cảm nhận được sự nhẹ nhõm, thư thái lan tỏa từ đầu đến chân.
          </p>
  
          <strong className="block mt-6 mb-2">Lợi ích của Thiền buông thư toàn thân</strong>
          <ul className="list-disc ml-6 mb-4">
            <li><b>Giải phóng căng thẳng tích tụ:</b> Giúp các nhóm cơ được nghỉ ngơi, giảm đau nhức và mệt mỏi.</li>
            <li><b>Cải thiện giấc ngủ:</b> Thư giãn sâu giúp bạn dễ dàng đi vào giấc ngủ và ngủ ngon hơn.</li>
            <li><b>Tái tạo năng lượng:</b> Sau mỗi lần thực hành, bạn sẽ cảm thấy cơ thể nhẹ nhàng, tinh thần sảng khoái hơn.</li>
            <li><b>Tăng nhận thức về cơ thể:</b> Bạn sẽ nhạy cảm hơn với những dấu hiệu căng thẳng để chủ động điều chỉnh.</li>
          </ul>
  
          <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
          <p>Hãy dành 10-15 phút cho bài tập này.</p>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <b>Chuẩn bị:</b> Nằm ngửa trên giường hoặc thảm, hai tay đặt xuôi theo thân, lòng bàn tay ngửa. Nhắm mắt lại, hít thở sâu vài lần để làm dịu tâm trí.
            </li>
            <li>
              <b>Thả lỏng từng vùng cơ thể:</b> Bắt đầu từ đỉnh đầu, nhẹ nhàng hướng sự chú ý đến từng bộ phận: trán, mắt, hàm, cổ, vai, cánh tay, bàn tay, ngực, bụng, lưng, hông, đùi, bắp chân, bàn chân. Ở mỗi vùng, hãy cảm nhận và chủ động thả lỏng, tưởng tượng mọi căng thẳng đang tan chảy ra ngoài.
            </li>
            <li>
              <b>Hít thở sâu và đều:</b> Khi thở vào, cảm nhận năng lượng mới tràn vào cơ thể. Khi thở ra, cảm nhận mọi mệt mỏi, căng thẳng rời khỏi bạn.
            </li>
            <li>
              <b>Quét lại toàn thân:</b> Sau khi đã đi qua từng vùng, hãy cảm nhận toàn bộ cơ thể đang thư giãn, nhẹ nhàng và bình yên.
            </li>
            <li>
              <b>Kết thúc:</b> Khi đã sẵn sàng, hãy hít một hơi thật sâu, nhẹ nhàng cử động các ngón tay, ngón chân, rồi từ từ mở mắt và trở lại với thực tại.
            </li>
          </ul>
          <p>
            Hãy thực hành thiền buông thư toàn thân mỗi ngày để duy trì sự cân bằng và tái tạo năng lượng cho cả thân và tâm.
          </p>
        </div>
      )
    },
        // ...existing code...
      "16": {
        title: 'Hít vào - Thở ra: Thiền chú tâm vào chuyển động của bụng',
        content: (
          <div className="text-justify leading-relaxed">
            <strong className="block text-lg mb-2">Hít vào - Thở ra: Thiền chú tâm vào chuyển động của bụng</strong>
            <p>
              "Hít vào - Thở ra" là một trong những phương pháp thiền cơ bản và hiệu quả nhất để đưa bạn trở về với hiện tại. Bằng cách chú tâm vào sự đầy lên và xẹp xuống của bụng, bạn sẽ có một "chiếc neo" vững chắc để giữ tâm trí mình lại, không cho nó chạy theo những suy nghĩ miên man.
            </p>
    
            <strong className="block mt-6 mb-2">Cách thực hành "Hít vào - Thở ra"</strong>
            <p>Đây là một bài tập đơn giản mà bạn có thể thực hiện ở bất cứ đâu.</p>
            <ul className="list-disc ml-6 mb-4">
              <li>
                <b>Tìm một tư thế thoải mái:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Bạn có thể ngồi trên ghế, trên gối thiền hoặc nằm ngửa.</li>
                  <li>Đặt một tay lên bụng, ngay dưới rốn, để có thể cảm nhận rõ hơn chuyển động của hơi thở.</li>
                </ul>
              </li>
              <li>
                <b>Bắt đầu quan sát:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Nhẹ nhàng nhắm mắt lại.</li>
                  <li>Từ từ hít một hơi sâu qua mũi. Khi bạn hít vào, hãy cảm nhận bụng đầy lên và tay bạn được nâng lên.</li>
                  <li>Sau đó, thở ra chậm rãi qua miệng. Khi bạn thở ra, hãy cảm nhận bụng xẹp xuống và tay bạn hạ xuống.</li>
                </ul>
              </li>
              <li>
                <b>Cảm nhận sự đầy lên và xẹp xuống:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Tiếp tục hít vào và thở ra một cách nhẹ nhàng.</li>
                  <li>Hướng toàn bộ sự chú ý của bạn vào cảm giác phồng lên và xẹp xuống của bụng.</li>
                  <li>Đừng cố gắng điều khiển hơi thở, chỉ đơn giản là để nó diễn ra một cách tự nhiên.</li>
                </ul>
              </li>
              <li>
                <b>Khi tâm trí xao lãng:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Khi bạn nhận thấy tâm trí mình đã đi lạc vào một suy nghĩ, một kế hoạch, hay một nỗi lo, hãy nhẹ nhàng ghi nhận điều đó.</li>
                  <li>Sau đó, từ từ và kiên nhẫn đưa sự chú ý trở lại với cảm giác của bụng đang phồng lên và xẹp xuống.</li>
                </ul>
              </li>
            </ul>
            <p>
              Hãy thử dành 5 phút mỗi ngày cho bài tập này. Đây là một cách tuyệt vời để bạn kết nối lại với bản thân và tìm thấy sự bình yên ngay trong chính hơi thở của mình.
            </p>
          </div>
        )
      },
    // ...existing code...    // ...existing code...
      "17": {
        title: "Thiền đứng - Kết nối với sự vững chãi và bình an",
        content: (
          <div className="text-justify leading-relaxed">
            <strong className="block text-lg mb-2">Thiền đứng - Kết nối với sự vững chãi và bình an</strong>
            <p>
              Thiền đứng là một kỹ thuật thiền đơn giản nhưng rất mạnh mẽ, giúp bạn rèn luyện sự chánh niệm ngay cả khi không ngồi. Nó là một cách tuyệt vời để kết nối với cơ thể và cảm nhận sự vững chãi, bình an từ bên trong.
            </p>
            <p>
              Khác với thiền ngồi, thiền đứng giúp bạn cảm nhận rõ hơn về sự tiếp xúc với mặt đất, từ đó xây dựng một nền tảng vững chắc cho cả thể chất và tinh thần. Nó dạy bạn cách tìm thấy sự tĩnh lặng ngay trong trạng thái hoạt động.
            </p>
    
            <strong className="block mt-6 mb-2">Lợi ích của Thiền đứng</strong>
            <ul className="list-disc ml-6 mb-4">
              <li><b>Tiếp đất và ổn định:</b> Việc đứng yên và cảm nhận cơ thể giúp bạn "tiếp đất" (grounding), thoát khỏi những suy nghĩ hỗn độn và tìm thấy sự bình yên, vững chãi ngay lập tức.</li>
              <li><b>Giải phóng căng thẳng:</b> Bạn sẽ dễ dàng nhận ra những vùng đang bị căng cứng như vai, lưng dưới hay hông và chủ động thả lỏng chúng.</li>
              <li><b>Tăng cường nhận thức cơ thể:</b> Bài tập này giúp bạn trở nên nhạy cảm hơn với những tín hiệu của cơ thể, từ cảm giác thăng bằng đến những chuyển động nhỏ nhất.</li>
              <li><b>Cải thiện tư thế:</b> Bằng cách chú ý đến cách bạn đứng, bạn sẽ dần dần điều chỉnh tư thế của mình một cách tự nhiên.</li>
            </ul>
    
            <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
            <p>Hãy dành 5-10 phút cho bài tập này.</p>
            <ul className="list-disc ml-6 mb-4">
              <li>
                <b>Tư thế chuẩn bị:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Đứng thẳng, hai chân dang rộng bằng vai.</li>
                  <li>Thả lỏng đầu gối, không khóa khớp.</li>
                  <li>Thả lỏng vai, để tay buông thõng hai bên hoặc đan vào nhau đặt trước bụng.</li>
                  <li>Nhẹ nhàng khép mắt lại.</li>
                </ul>
              </li>
              <li>
                <b>Bắt đầu với hơi thở:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Hít một vài hơi thở sâu để làm dịu tâm trí và cơ thể.</li>
                  <li>Hít vào qua mũi và thở ra qua miệng, cảm nhận sự nhẹ nhõm lan tỏa.</li>
                </ul>
              </li>
              <li>
                <b>Hướng sự chú ý đến cơ thể:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Đưa toàn bộ sự chú ý của bạn xuống lòng bàn chân. Cảm nhận sự tiếp xúc của bàn chân với mặt đất. Cảm nhận trọng lượng cơ thể đang dồn lên hai chân.</li>
                  <li>Từ từ đưa sự chú ý lên trên: bắp chân, đầu gối, đùi, hông, bụng, ngực, vai và cánh tay.</li>
                  <li>Ghi nhận mọi cảm giác ở mỗi bộ phận. Có sự căng cứng, nóng hay lạnh, hay cảm giác nào khác không? Chỉ đơn giản là quan sát.</li>
                </ul>
              </li>
              <li>
                <b>Cảm nhận sự dao động:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Cơ thể bạn không bao giờ hoàn toàn đứng yên. Hãy nhẹ nhàng cảm nhận sự dao động tự nhiên của nó, giống như một cây sậy đang lay động trong gió.</li>
                  <li>Đây là một phần của thiền, chấp nhận mọi thứ như chúng vốn có.</li>
                </ul>
              </li>
              <li>
                <b>Khi tâm trí xao lãng:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Khi tâm trí bạn bắt đầu suy nghĩ, hãy nhẹ nhàng nhận biết điều đó và đưa sự chú ý trở lại với cảm giác ở lòng bàn chân.</li>
                </ul>
              </li>
            </ul>
            <p>
              Thiền đứng là một cách tuyệt vời để bạn tìm thấy sự bình yên ngay giữa cuộc sống bận rộn. Bạn có thể thực hành nó ở bất cứ đâu, từ văn phòng đến phòng khách. Hãy thử ngay nhé.
            </p>
          </div>
        )
      },
    // ...existing code...    // ...existing code...
      "18": {
        title: "Thiền trước khi ngủ - Đưa tâm trí và cơ thể vào trạng thái nghỉ ngơi",
        content: (
          <div className="text-justify leading-relaxed">
            <strong className="block text-lg mb-2">Thiền trước khi ngủ - Đưa tâm trí và cơ thể vào trạng thái nghỉ ngơi</strong>
            <p>
              Thiền trước khi ngủ là một cách tuyệt vời để giúp tâm trí và cơ thể bạn chuyển từ trạng thái hoạt động sang trạng thái nghỉ ngơi. Sau một ngày dài, tâm trí chúng ta thường vẫn còn bận rộn với những suy nghĩ, lo lắng và căng thẳng, khiến việc đi vào giấc ngủ trở nên khó khăn.
            </p>
            <p>
              Bài thiền này không phải là để bạn cố gắng ngủ, mà là để tạo ra những điều kiện lý tưởng cho giấc ngủ tự nhiên đến. Nó giúp bạn làm dịu hệ thần kinh, giải phóng căng thẳng và đưa tâm trí về trạng thái bình yên.
            </p>
    
            <strong className="block mt-6 mb-2">Lợi ích của Thiền trước khi ngủ</strong>
            <ul className="list-disc ml-6 mb-4">
              <li><b>Làm dịu tâm trí đang chạy đua:</b> Thiền giúp bạn buông bỏ những suy nghĩ miên man và những lo lắng về ngày mai, từ đó giúp não bộ được thư giãn.</li>
              <li><b>Giải phóng căng thẳng thể chất:</b> Thường chúng ta tích tụ căng thẳng ở các cơ bắp mà không hay biết. Thiền giúp bạn nhận biết và thả lỏng chúng một cách có ý thức.</li>
              <li><b>Cải thiện chất lượng giấc ngủ:</b> Khi đi vào giấc ngủ từ một trạng thái bình yên, bạn sẽ có một giấc ngủ sâu hơn, ngon hơn và phục hồi tốt hơn.</li>
            </ul>
    
            <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
            <p>Hãy dành 10 phút cho bài tập này.</p>
            <ul className="list-disc ml-6 mb-4">
              <li>
                <b>Tư thế chuẩn bị:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Nằm xuống giường, trong tư thế thoải mái nhất của bạn (nằm ngửa hoặc nằm nghiêng).</li>
                  <li>Điều chỉnh gối sao cho đầu và cổ được nâng đỡ tốt.</li>
                  <li>Nhẹ nhàng nhắm mắt lại.</li>
                </ul>
              </li>
              <li>
                <b>Hít thở sâu để thư giãn:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Đặt một tay lên bụng.</li>
                  <li>Hít vào một hơi thật sâu qua mũi, đếm chậm đến 4.</li>
                  <li>Thở ra từ từ qua miệng, đếm chậm đến 6.</li>
                  <li>Lặp lại 3-5 lần để làm dịu nhịp tim và hệ thần kinh.</li>
                </ul>
              </li>
              <li>
                <b>Quét cơ thể và thả lỏng:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Đưa toàn bộ sự chú ý của bạn lên đỉnh đầu. Nhận biết mọi cảm giác ở đó.</li>
                  <li>Từ từ di chuyển sự chú ý xuống khuôn mặt. Nhẹ nhàng thả lỏng trán, quai hàm và khóe miệng.</li>
                  <li>Di chuyển xuống cổ và vai. Khi thở ra, hãy tưởng tượng mọi căng thẳng ở hai bờ vai đang tan chảy và chảy xuống qua cánh tay.</li>
                  <li>Tiếp tục di chuyển xuống ngực, bụng, hông, đùi, đầu gối, bắp chân, mắt cá chân và cuối cùng là bàn chân. Ở mỗi bộ phận, hãy nhận biết cảm giác và nhẹ nhàng thả lỏng nó khi thở ra.</li>
                </ul>
              </li>
              <li>
                <b>Để suy nghĩ trôi qua:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Khi bạn đang quét cơ thể, tâm trí sẽ bị xao lãng bởi những suy nghĩ về ngày hôm nay hoặc ngày mai. Điều này hoàn toàn bình thường.</li>
                  <li>Hãy nhẹ nhàng ghi nhận chúng và để chúng trôi qua, giống như những đám mây trôi trên bầu trời. Đừng bám víu hay đi theo chúng.</li>
                </ul>
              </li>
              <li>
                <b>Kết thúc:</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Từ từ đưa sự chú ý trở lại hơi thở của bạn.</li>
                  <li>Cảm nhận hơi thở đi vào và đi ra một cách nhẹ nhàng.</li>
                  <li>Giữ sự chú ý ở đó cho đến khi bạn từ từ đi vào giấc ngủ.</li>
                </ul>
              </li>
            </ul>
            <p>
              Chúc bạn có một giấc ngủ thật ngon và sâu!
            </p>
          </div>
        )
      },
            // ...existing code...
        "19": {
          title: "Hướng sự chú ý vào lòng bàn tay - Chiếc neo của sự tĩnh lặng",
          content: (
            <div className="text-justify leading-relaxed">
              <strong className="block text-lg mb-2">Hướng sự chú ý vào lòng bàn tay - Chiếc neo của sự tĩnh lặng</strong>
              <p>
                Hành động đơn giản là hướng sự chú ý vào lòng bàn tay là một trong những cách hiệu quả nhất để đưa tâm trí bạn trở về với hiện tại. Lòng bàn tay là nơi rất nhạy cảm với những cảm giác vật lý, trở thành một "chiếc neo" hoàn hảo giúp bạn tiếp đất, thoát khỏi những suy nghĩ hỗn loạn và tìm thấy sự tĩnh lặng.
              </p>
              <p>
                Kỹ thuật này không đòi hỏi bạn phải làm gì cả, mà chỉ cần ghi nhận những gì đang diễn ra trong lòng bàn tay mình, dù là nhỏ nhất.
              </p>
      
              <strong className="block mt-6 mb-2">Lợi ích của việc Hướng sự chú ý vào lòng bàn tay</strong>
              <ul className="list-disc ml-6 mb-4">
                <li><b>Tiếp đất tức thì:</b> Khi bạn cảm thấy lo âu hoặc căng thẳng, việc tập trung vào những cảm giác cụ thể ở lòng bàn tay sẽ ngay lập tức kéo tâm trí bạn ra khỏi những suy nghĩ trừu tượng và hướng vào thực tại.</li>
                <li><b>Tăng nhận thức cơ thể:</b> Bạn sẽ trở nên nhạy cảm hơn với những tín hiệu tinh tế từ cơ thể mình. Đây là một kỹ năng quan trọng để nhận biết và xử lý căng thẳng.</li>
                <li><b>Giảm phiền não:</b> Bằng cách cho tâm trí một nhiệm vụ rõ ràng, bạn sẽ giảm bớt sự xao lãng và làm dịu đi những suy nghĩ không ngừng nghỉ.</li>
              </ul>
      
              <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
              <p>Hãy dành 5 phút cho bài tập này.</p>
              <ul className="list-disc ml-6 mb-4">
                <li>
                  <b>Tư thế chuẩn bị:</b>
                  <ul className="list-disc ml-6 mt-2">
                    <li>Ngồi thoải mái trên ghế, lưng thẳng tự nhiên.</li>
                    <li>Đặt hai tay lên đùi, lòng bàn tay ngửa lên hoặc úp xuống.</li>
                    <li>Nhẹ nhàng khép mắt lại.</li>
                  </ul>
                </li>
                <li>
                  <b>Bắt đầu với hơi thở:</b>
                  <ul className="list-disc ml-6 mt-2">
                    <li>Hít một hơi thật sâu qua mũi, phình bụng.</li>
                    <li>Thở ra chậm rãi qua miệng, cảm nhận sự thư giãn lan tỏa. Lặp lại 2-3 lần.</li>
                  </ul>
                </li>
                <li>
                  <b>Hướng sự chú ý vào lòng bàn tay:</b>
                  <ul className="list-disc ml-6 mt-2">
                    <li>Nhẹ nhàng di chuyển toàn bộ sự chú ý của bạn vào lòng bàn tay phải.</li>
                    <li><b>Cảm nhận nhiệt độ:</b> Lòng bàn tay bạn đang ấm hay mát?</li>
                    <li><b>Cảm nhận áp lực:</b> Có cảm giác áp lực nào từ việc đặt tay lên đùi hay không?</li>
                    <li><b>Cảm nhận sự tê buốt:</b> Có bất kỳ cảm giác châm chích hay tê buốt nào không?</li>
                    <li><b>Ghi nhận:</b> Hãy chỉ quan sát những cảm giác này, không phán xét, không cố gắng thay đổi chúng.</li>
                  </ul>
                </li>
                <li>
                  <b>Lặp lại với tay còn lại:</b>
                  <ul className="list-disc ml-6 mt-2">
                    <li>Sau một vài phút, nhẹ nhàng chuyển sự chú ý sang lòng bàn tay trái và lặp lại quá trình.</li>
                    <li>Sau đó, hãy cảm nhận cả hai lòng bàn tay cùng một lúc.</li>
                  </ul>
                </li>
                <li>
                  <b>Kết thúc:</b>
                  <ul className="list-disc ml-6 mt-2">
                    <li>Khi bạn sẵn sàng, hãy hít một hơi thật sâu.</li>
                    <li>Từ từ mở mắt, nhưng vẫn giữ sự chú tâm vào cảm giác ở lòng bàn tay trong vài giây cuối.</li>
                  </ul>
                </li>
              </ul>
              <p>
                Hãy nhớ rằng, mọi cảm giác đều là bài học. Càng thực hành, bạn sẽ càng dễ dàng tìm thấy sự bình yên ngay trong chính cơ thể mình.
              </p>
            </div>
          )
        },
      // ...existing code...      // ...existing code...
        "20": {
          title: "Thiền với một ngọn nến - Tratraka và sự tập trung vào ánh sáng",
          content: (
            <div className="text-justify leading-relaxed">
              <strong className="block text-lg mb-2">Thiền với một ngọn nến - Tratraka và sự tập trung vào ánh sáng</strong>
              <p>
                Thiền với một ngọn nến, hay còn gọi là Thiền Tratraka trong truyền thống yoga, là một kỹ thuật thiền định mạnh mẽ, sử dụng một đối tượng bên ngoài để rèn luyện sự tập trung và làm dịu tâm trí. Ánh sáng mềm mại và chuyển động của ngọn lửa là một "chiếc neo" trực quan hoàn hảo, giúp bạn dễ dàng đưa sự chú ý trở lại với hiện tại.
              </p>
              <p>
                Phương pháp này không chỉ giúp bạn tĩnh tâm mà còn giúp cải thiện thị lực và khả năng tập trung vào một điểm duy nhất trong cuộc sống.
              </p>
      
              <strong className="block mt-6 mb-2">Lợi ích của Thiền với một ngọn nến</strong>
              <ul className="list-disc ml-6 mb-4">
                <li><b>Tăng cường sự tập trung:</b> Đây là một bài tập trực tiếp để củng cố khả năng duy trì sự chú ý của bạn. Bạn sẽ thấy mình ít bị xao lãng hơn.</li>
                <li><b>Làm dịu tâm trí:</b> Ánh sáng nhấp nháy của ngọn nến có một sức mạnh thôi miên, giúp làm dịu hệ thần kinh và giảm sự "chạy nhảy" của tâm trí.</li>
                <li><b>Tăng cường khả năng hình dung:</b> Khi bạn nhắm mắt và giữ lại hình ảnh ngọn lửa trong tâm trí, bạn đang rèn luyện khả năng hình dung, một kỹ năng hữu ích trong nhiều lĩnh vực khác.</li>
                <li><b>Tạo không gian tĩnh lặng:</b> Ánh sáng yếu ớt của ngọn nến tự nhiên tạo ra một bầu không khí yên bình, giúp bạn dễ dàng đi vào trạng thái thiền định hơn.</li>
              </ul>
      
              <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
              <p>Hãy dành 5-10 phút cho bài tập này.</p>
              <ul className="list-disc ml-6 mb-4">
                <li>
                  <b>Chuẩn bị:</b>
                  <ul className="list-disc ml-6 mt-2">
                    <li>Tìm một căn phòng tối và yên tĩnh.</li>
                    <li>Đặt một ngọn nến trên một bề mặt ổn định, an toàn, cách bạn khoảng một sải tay. Ngọn nến nên ở ngang tầm mắt khi bạn ngồi.</li>
                    <li>Ngồi thẳng lưng, thoải mái.</li>
                  </ul>
                </li>
                <li>
                  <b>Tập trung vào ngọn lửa:</b>
                  <ul className="list-disc ml-6 mt-2">
                    <li>Nhẹ nhàng mở mắt và nhìn vào ngọn lửa.</li>
                    <li>Nhìn một cách mềm mại, không cố gắng trừng mắt. Hãy để đôi mắt bạn thư giãn và chớp mắt ít nhất có thể.</li>
                    <li>Quan sát mọi khía cạnh của ngọn lửa: màu sắc, hình dáng, cách nó nhấp nháy và cả quầng sáng xung quanh.</li>
                    <li>Hãy cảm nhận cả hơi ấm mà ngọn lửa tỏa ra, dù là nhỏ nhất.</li>
                  </ul>
                </li>
                <li>
                  <b>Khi tâm trí xao lãng:</b>
                  <ul className="list-disc ml-6 mt-2">
                    <li>Chắc chắn tâm trí bạn sẽ đi lạc vào suy nghĩ. Khi điều đó xảy ra, đừng tự trách mình.</li>
                    <li>Hãy nhẹ nhàng ghi nhận suy nghĩ đó và từ từ đưa ánh mắt và sự chú ý quay trở lại với ngọn nến.</li>
                  </ul>
                </li>
                <li>
                  <b>Kết thúc:</b>
                  <ul className="list-disc ml-6 mt-2">
                    <li>Sau 5-10 phút, nhẹ nhàng nhắm mắt lại.</li>
                    <li>Hãy giữ hình ảnh của ngọn lửa trong tâm trí bạn. Cảm nhận ánh sáng và hơi ấm trong bóng tối của đôi mắt nhắm.</li>
                    <li>Khi hình ảnh mờ dần, bạn có thể từ từ mở mắt và trở lại với không gian.</li>
                  </ul>
                </li>
              </ul>
              <p>
                Thực hành thiền này không chỉ giúp bạn tìm thấy sự tĩnh lặng mà còn là một cách tuyệt vời để kết nối với vẻ đẹp và sự bình yên trong cuộc sống.
              </p>
            </div>
          )
        },
      // ...existing code...      // filepath: c:\Users\user\Documents\Coding\nim-main\app\library\beginner\[id]\page.tsx
      // ...existing code...
        "21": {
          title: "Giữ sự tỉnh táo khi thiền - Mẹo vượt qua cảm giác buồn ngủ",
          content: (
            <div className="text-justify leading-relaxed">
              <strong className="block text-lg mb-2">Giữ sự tỉnh táo khi thiền - Mẹo vượt qua cảm giác buồn ngủ</strong>
              <p>
                Cảm giác buồn ngủ khi thiền là điều thường gặp, nhất là với người mới bắt đầu. Đây không phải là vấn đề lớn, mà chỉ là phản ứng tự nhiên của cơ thể khi được thư giãn sâu. Thiền cần sự cân bằng giữa thả lỏng và tỉnh thức. Nếu quá thả lỏng, bạn dễ rơi vào trạng thái mơ màng.
              </p>
              <p>
                Dưới đây là một số mẹo giúp bạn duy trì sự tỉnh táo trong quá trình thiền.
              </p>
      
              <strong className="block mt-6 mb-2">Chuẩn bị trước khi thiền</strong>
              <ul className="list-disc ml-6 mb-4">
                <li>
                  <b>Chọn thời điểm phù hợp:</b> Tránh thiền ngay sau khi ăn no hoặc khi quá mệt. Buổi sáng hoặc chiều là thời điểm lý tưởng khi cơ thể còn tỉnh táo.
                </li>
                <li>
                  <b>Không gian sáng và thoáng:</b> Thiền trong phòng sáng, có không khí lưu thông sẽ giúp bạn tỉnh táo hơn.
                </li>
                <li>
                  <b>Uống nước:</b> Một cốc nước mát trước khi thiền giúp làm mới cơ thể.
                </li>
              </ul>
      
              <strong className="block mt-6 mb-2">Trong lúc thiền</strong>
              <ul className="list-disc ml-6 mb-4">
                <li>
                  <b>Ngồi thẳng lưng:</b> Tránh nằm thiền. Ngồi thẳng giúp duy trì sự tỉnh táo tự nhiên.
                </li>
                <li>
                  <b>Mở mắt nhẹ nhàng:</b> Nếu cảm thấy buồn ngủ, hãy mở mắt nhìn xuống sàn hoặc một điểm cố định phía trước.
                </li>
                <li>
                  <b>Điều chỉnh hơi thở:</b> Khi thấy buồn ngủ, hãy hít vào sâu hơn và thở ra mạnh mẽ hơn một chút để tăng lượng oxy cho não.
                </li>
                <li>
                  <b>Thiền đi bộ:</b> Nếu vẫn thấy buồn ngủ, hãy thử đứng dậy và thực hành thiền đi bộ, tập trung vào từng bước chân.
                </li>
              </ul>
              <p>
                Hãy nhớ, mục tiêu của thiền là duy trì sự tỉnh thức và quan sát mọi cảm giác, kể cả cảm giác buồn ngủ. Nhẹ nhàng nhận biết và áp dụng các mẹo trên để giữ sự tỉnh táo trong quá trình thực hành.
              </p>
            </div>
          )
        },
      // ...existing code...      // ...existing code...
      "22": {
        title: "Thiền 10 phút - Cột mốc mới cho sự bền bỉ và tĩnh lặng",
        content: (
          <div className="text-justify leading-relaxed">
            <strong className="block text-lg mb-2">Thiền 10 phút - Cột mốc mới cho sự bền bỉ và tĩnh lặng</strong>
            <p>
              Chúc mừng bạn đã sẵn sàng cho mốc 10 phút! Đây là một cột mốc quan trọng trong hành trình thiền của bạn. Việc tăng thời gian lên 10 phút không chỉ giúp bạn trải nghiệm sự thư giãn sâu hơn mà còn xây dựng sự bền bỉ và kiên nhẫn cho tâm trí.
            </p>
            <p>
              10 phút là khoảng thời gian lý tưởng để bạn vượt qua giai đoạn xao lãng ban đầu và thực sự đi vào trạng thái tĩnh lặng. Đây là lúc những lợi ích của thiền trở nên rõ rệt hơn bao giờ hết.
            </p>
      
            <strong className="block mt-6 mb-2">Hướng dẫn Thiền 10 phút</strong>
            <p>Hãy đặt hẹn giờ (timer) 10 phút và bắt đầu nhé!</p>
      
            <ul className="list-disc ml-6 mb-4">
              <li>
                <b>Chuẩn bị (Phút 1):</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Tìm một nơi yên tĩnh và ngồi thẳng lưng, thoải mái trên ghế hoặc trên gối thiền.</li>
                  <li>Nhẹ nhàng khép mắt lại.</li>
                  <li>Hít một vài hơi thở sâu để làm dịu tâm trí và cơ thể.</li>
                </ul>
              </li>
              <li>
                <b>Hơi thở bụng (Phút 2-3):</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Đặt một tay lên bụng để cảm nhận rõ hơn.</li>
                  <li>Hít một hơi thật sâu qua mũi, cảm nhận bụng phồng lên.</li>
                  <li>Thở ra chậm rãi qua miệng, cảm nhận bụng xẹp xuống.</li>
                  <li>Thực hành chu trình này trong khoảng 2 phút để làm nền tảng cho sự tĩnh lặng.</li>
                </ul>
              </li>
              <li>
                <b>Quan sát Hơi thở tự nhiên và Buông bỏ suy nghĩ (Phút 4-9):</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Hãy để hơi thở trở về nhịp điệu tự nhiên của nó.</li>
                  <li>Đưa toàn bộ sự chú ý vào cảm giác của hơi thở khi nó đi vào và đi ra, có thể là ở cánh mũi hoặc ở bụng.</li>
                  <li>
                    Đây là giai đoạn quan trọng nhất. Khi tâm trí bạn bắt đầu đi lạc, đừng tự trách mình. Hãy nhẹ nhàng ghi nhận suy nghĩ đó ("suy nghĩ về công việc," "lo lắng,"...) và sau đó từ từ đưa sự chú ý quay trở lại với hơi thở.
                  </li>
                  <li>
                    Hãy xem đây là bài tập rèn luyện. Mỗi lần bạn đưa sự chú ý trở lại là một lần bạn đang củng cố khả năng tập trung của mình.
                  </li>
                </ul>
              </li>
              <li>
                <b>Kết thúc (Phút 10):</b>
                <ul className="list-disc ml-6 mt-2">
                  <li>Khi tiếng chuông báo thức vang lên, hãy dành một vài giây để cảm nhận toàn bộ cơ thể và trạng thái của tâm trí bạn.</li>
                  <li>Hít một hơi thật sâu và từ từ mở mắt, trở lại với không gian xung quanh một cách nhẹ nhàng.</li>
                  <li>Hãy cảm nhận sự khác biệt mà chỉ thêm vài phút thiền mang lại. Thiền 10 phút mỗi ngày sẽ dần trở thành một thói quen tự nhiên, giúp bạn đối diện với cuộc sống một cách bình yên và sáng suốt hơn.</li>
                </ul>
              </li>
            </ul>
          </div>
        )
      },
        // ...existing code...
    "23": {
      title: "Thiền với âm nhạc - Lắng nghe có chủ ý và kết nối cảm xúc",
      content: (
        <div className="text-justify leading-relaxed">
          <strong className="block text-lg mb-2">Thiền với âm nhạc - Lắng nghe có chủ ý và kết nối cảm xúc</strong>
          <p>
            Thiền với âm nhạc là một cách tuyệt vời để kết hợp chánh niệm vào một trải nghiệm mà nhiều người đã yêu thích. Thay vì sử dụng sự im lặng làm nền tảng, bạn sẽ sử dụng âm nhạc để hướng sự chú ý, làm dịu tâm trí và kết nối với cảm xúc một cách sâu sắc hơn.
          </p>
          <p>
            Đây không phải là việc nghe nhạc một cách thụ động như thường lệ, mà là một hành động lắng nghe có chủ ý, hoàn toàn hiện diện trong từng nốt nhạc.
          </p>
          <strong className="block mt-6 mb-2">Lợi ích của việc Thiền với âm nhạc</strong>
          <ul className="list-disc ml-6 mb-4">
            <li><b>Làm dịu tâm trí đang hỗn loạn:</b> Âm nhạc, đặc biệt là nhạc không lời, có thể giúp xoa dịu những suy nghĩ miên man và đưa bạn vào trạng thái thư giãn nhanh chóng hơn.</li>
            <li><b>Tiếp cận cảm xúc:</b> Âm nhạc có thể là một cánh cửa để bạn khám phá và chấp nhận những cảm xúc sâu kín. Bằng cách lắng nghe một cách có ý thức, bạn có thể nhận ra những cảm xúc mà bản thân đang trải qua mà không cần phải phán xét.</li>
            <li><b>Tăng cường khả năng tập trung:</b> Khi bạn tập trung vào âm nhạc, bạn đang rèn luyện khả năng duy trì sự chú ý, giúp bạn ít bị xao lãng hơn trong cuộc sống.</li>
            <li><b>Tạo ra một không gian thiền định riêng:</b> Với âm nhạc, bạn có thể biến bất cứ nơi nào thành không gian thiền, giúp việc thực hành trở nên dễ dàng và thuận tiện hơn.</li>
          </ul>
          <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
          <p>Hãy dành 10-15 phút cho bài tập này.</p>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <b>Chuẩn bị:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Tìm một nơi yên tĩnh và thoải mái để ngồi.</li>
                <li>Chọn một bản nhạc không lời mà bạn yêu thích, có giai điệu nhẹ nhàng và chậm rãi, ví dụ như nhạc cổ điển, nhạc thiền, hoặc nhạc ambient.</li>
                <li>Đeo tai nghe nếu bạn muốn loại bỏ những âm thanh bên ngoài.</li>
              </ul>
            </li>
            <li>
              <b>Bắt đầu:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Ngồi thẳng lưng, thả lỏng vai và tay.</li>
                <li>Nhẹ nhàng khép mắt lại.</li>
                <li>Bắt đầu bản nhạc.</li>
              </ul>
            </li>
            <li>
              <b>Lắng nghe có chủ ý:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Đưa toàn bộ sự chú ý của bạn vào âm nhạc.</li>
                <li>Không chỉ nghe giai điệu chung, hãy cố gắng lắng nghe từng lớp âm thanh: tiếng đàn, tiếng sáo, tiếng trống... Hãy khám phá từng nốt nhạc.</li>
                <li>Cảm nhận âm nhạc. Âm nhạc có tạo ra cảm giác gì trong bạn không? Có làm bạn cảm thấy bình yên, vui vẻ, hay buồn bã không? Hãy cho phép những cảm xúc này xuất hiện mà không cần phải dán nhãn hay phân tích chúng.</li>
                <li>Hãy cảm nhận âm nhạc như một dòng nước chảy qua cơ thể bạn, hoặc như một luồng khí tràn ngập không gian.</li>
              </ul>
            </li>
            <li>
              <b>Khi tâm trí đi lạc:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Chắc chắn tâm trí bạn sẽ bắt đầu suy nghĩ về việc khác. Điều đó hoàn toàn bình thường.</li>
                <li>Khi bạn nhận ra mình đã đi lạc, hãy nhẹ nhàng ghi nhận suy nghĩ đó, và sau đó từ từ đưa sự chú ý quay trở lại với âm nhạc. Hãy lắng nghe lại từ đầu, như thể bạn đang nghe nó lần đầu tiên.</li>
              </ul>
            </li>
            <li>
              <b>Kết thúc:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Khi bản nhạc kết thúc, hãy dành vài giây để ngồi trong im lặng.</li>
                <li>Cảm nhận sự tĩnh lặng và bình yên mà âm nhạc đã để lại.</li>
                <li>Khi bạn đã sẵn sàng, từ từ mở mắt và trở lại với không gian xung quanh.</li>
              </ul>
            </li>
          </ul>
          <p>
            Thiền với âm nhạc là một cách tuyệt vời để bạn tìm thấy sự bình yên và kết nối sâu sắc hơn với bản thân. Hãy thử thực hành ngay hôm nay nhé.
          </p>
        </div>
      )
    },
    "24": {
      title: "Thiền với cảm giác nhiệt độ - Chánh niệm qua xúc giác",
      content: (
        <div className="text-justify leading-relaxed">
          <strong className="block text-lg mb-2">Thiền với cảm giác nhiệt độ - Chánh niệm qua xúc giác</strong>
          <p>
            Thiền với những cảm giác về nhiệt độ là một cách tuyệt vời để bạn rèn luyện sự chánh niệm một cách tinh tế. Bằng cách hướng sự chú ý vào những thay đổi về nhiệt độ trên da, bạn sẽ học cách kết nối với cơ thể và môi trường xung quanh một cách sâu sắc hơn.
          </p>
          <p>
            Đây là một kỹ thuật đơn giản nhưng hiệu quả, giúp bạn thoát khỏi những suy nghĩ miên man và neo mình vào hiện tại thông qua một giác quan thường bị bỏ qua: cảm giác về nhiệt độ.
          </p>
          <strong className="block mt-6 mb-2">Lợi ích của việc Chú tâm vào nhiệt độ</strong>
          <ul className="list-disc ml-6 mb-4">
            <li><b>Tăng cường sự nhạy cảm:</b> Bạn sẽ bắt đầu nhận ra những cảm giác tinh tế mà bạn thường bỏ qua, từ hơi mát của làn gió nhẹ cho đến hơi ấm của quần áo.</li>
            <li><b>Tiếp đất tức thì:</b> Cảm giác nóng và lạnh luôn tồn tại ở hiện tại. Việc tập trung vào chúng sẽ ngay lập tức kéo tâm trí bạn ra khỏi quá khứ hay tương lai.</li>
            <li><b>Học cách không phán xét:</b> Khi thực hành, bạn học cách chấp nhận các cảm giác lạnh hay ấm như chúng vốn có, không dán nhãn "tốt" hay "xấu". Kỹ năng này sẽ giúp bạn dễ dàng chấp nhận những trải nghiệm khác trong cuộc sống.</li>
            <li><b>Làm dịu hệ thần kinh:</b> Tập trung vào các cảm giác vật lý có thể giúp giảm lo âu và mang lại cảm giác bình yên cho tâm trí.</li>
          </ul>
          <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
          <p>Hãy dành 5-10 phút cho bài tập này.</p>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <b>Tư thế chuẩn bị:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Ngồi hoặc nằm ở một tư thế thoải mái.</li>
                <li>Nhẹ nhàng khép mắt lại.</li>
                <li>Hít một vài hơi thở sâu để làm dịu tâm trí.</li>
              </ul>
            </li>
            <li>
              <b>Chọn một vùng da:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Đưa toàn bộ sự chú ý của bạn vào một vùng da, chẳng hạn như mu bàn tay hoặc khuôn mặt.</li>
                <li>Bạn có thể để tay mình trong không khí hoặc chạm vào một vật nào đó có nhiệt độ khác biệt (ví dụ: một chiếc bàn).</li>
              </ul>
            </li>
            <li>
              <b>Quan sát những thay đổi nhiệt độ:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Hãy tập trung vào những cảm giác ở vùng da đó.</li>
                <li><b>Cảm nhận:</b> Có cảm giác mát hay ấm không?</li>
                <li><b>Thay đổi:</b> Cảm giác đó có thay đổi khi bạn hít vào hay thở ra không?</li>
                <li><b>Khám phá:</b> Có vùng da nào ấm hơn hay mát hơn không?</li>
                <li>Hãy chỉ quan sát những cảm giác này một cách tò mò, không cố gắng tạo ra chúng hay làm chúng biến mất.</li>
              </ul>
            </li>
            <li>
              <b>Mở rộng sự chú ý:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Sau khi đã tập trung vào một vùng, bạn có thể từ từ mở rộng sự chú ý ra toàn bộ cơ thể.</li>
                <li>Cảm nhận những vùng da có nhiệt độ khác nhau. Ví dụ, lòng bàn chân của bạn có ấm hơn không?</li>
              </ul>
            </li>
            <li>
              <b>Kết thúc:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Khi bạn sẵn sàng, hãy hít một hơi thật sâu.</li>
                <li>Từ từ mở mắt, nhưng vẫn giữ sự chú tâm vào cảm giác nhiệt độ trong vài giây cuối.</li>
              </ul>
            </li>
          </ul>
          <p>
            Hãy nhớ rằng, mọi cảm giác đều là một cánh cửa để bạn đi vào khoảnh khắc hiện tại. Càng thực hành, bạn sẽ càng dễ dàng tìm thấy sự bình yên ngay trong chính cơ thể mình.
          </p>
        </div>
      )
    },
    "25": {
      title: "Thiền sau khi thức dậy - Khởi đầu ngày mới với sự tỉnh thức",
      content: (
        <div className="text-justify leading-relaxed">
          <strong className="block text-lg mb-2">Thiền sau khi thức dậy - Khởi đầu ngày mới với sự tỉnh thức</strong>
          <p>
            Thiền sau khi thức dậy là một cách tuyệt vời để bắt đầu ngày mới một cách có ý thức. Thay vì lao vào công việc và những lo toan ngay lập tức, bạn sẽ dành vài phút để thiết lập tâm trạng bình yên và tỉnh táo, giúp bạn đối diện với những thử thách trong ngày một cách sáng suốt hơn.
          </p>
          <p>
            Bài thiền này giống như một "buổi tập thể dục" cho tâm trí ngay từ khi bạn tỉnh giấc, giúp bạn chuyển đổi từ trạng thái mơ màng sang trạng thái hiện diện.
          </p>
          <strong className="block mt-6 mb-2">Lợi ích của Thiền sau khi thức dậy</strong>
          <ul className="list-disc ml-6 mb-4">
            <li><b>Tạo sự tỉnh táo:</b> Thiền giúp đánh thức tâm trí một cách nhẹ nhàng, thay vì phản ứng với một loạt thông tin và nhiệm vụ ngay lập tức.</li>
            <li><b>Thiết lập ý định cho ngày mới:</b> Trong vài phút thiền, bạn có thể định hình những ý định tích cực cho ngày hôm nay, chẳng hạn như kiên nhẫn hơn, tập trung hơn, hoặc biết ơn hơn.</li>
            <li><b>Giảm căng thẳng:</b> Bằng cách thiền, bạn giải tỏa những lo lắng có thể đến ngay lập tức, tạo ra một nền tảng bình yên cho cả ngày.</li>
          </ul>
          <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
          <p>Hãy dành 5-10 phút cho bài tập này.</p>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <b>Khi đồng hồ báo thức vang lên:</b> Đừng vội vàng tắt chuông và kiểm tra điện thoại. Hãy tắt báo thức và nằm yên tại chỗ.
            </li>
            <li>
              <b>Bắt đầu từ trên giường:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Nằm ngửa thoải mái, nhắm mắt lại.</li>
                <li>Hít vào một hơi thật sâu qua mũi, phình bụng lên.</li>
                <li>Thở ra từ từ bằng miệng, giải phóng mọi căng thẳng còn sót lại từ giấc ngủ.</li>
              </ul>
            </li>
            <li>
              <b>Quan sát cơ thể:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Từ từ đưa sự chú ý đến lòng bàn chân, cảm nhận mọi cảm giác ở đó.</li>
                <li>Di chuyển sự chú ý lên trên, qua bắp chân, đùi, hông, lưng, bụng, ngực, vai, cổ và cuối cùng là khuôn mặt.</li>
                <li>Nhận biết bất kỳ sự căng cứng hay nặng nề nào và nhẹ nhàng thả lỏng chúng.</li>
              </ul>
            </li>
            <li>
              <b>Tập trung vào hơi thở:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Bây giờ, hãy hướng toàn bộ sự chú ý vào hơi thở tự nhiên của bạn.</li>
                <li>Cảm nhận hơi thở đi vào và đi ra qua mũi.</li>
                <li>Nếu tâm trí bạn bắt đầu nghĩ về công việc, hãy nhẹ nhàng ghi nhận suy nghĩ đó và từ từ đưa sự chú ý trở lại với hơi thở.</li>
              </ul>
            </li>
            <li>
              <b>Kết thúc:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Khi bạn đã sẵn sàng, hãy mở mắt ra và cảm nhận căn phòng.</li>
                <li>Thầm cảm ơn một điều gì đó nhỏ bé trong cuộc sống và đặt ra một ý định tích cực cho ngày mới.</li>
              </ul>
            </li>
          </ul>
          <p>
            Thực hành thiền sau khi thức dậy là một cách đơn giản nhưng hiệu quả để bạn bắt đầu một ngày mới tràn đầy năng lượng và bình yên.
          </p>
        </div>
      )
    },
    "26": {
      title: "Nhận biết sự khó chịu - Đối diện và chấp nhận cảm giác không thoải mái",
      content: (
        <div className="text-justify leading-relaxed">
          <strong className="block text-lg mb-2">Nhận biết sự khó chịu - Đối diện và chấp nhận cảm giác không thoải mái</strong>
          <p>
            Nhận biết sự khó chịu là một trong những bài tập thiền khó nhưng cũng mạnh mẽ nhất. Trong cuộc sống, chúng ta thường có xu hướng tránh né những cảm giác không thoải mái, dù đó là cơn đau thể chất hay sự lo âu, thất vọng. Thiền dạy bạn cách đối diện và chấp nhận những cảm giác đó một cách có ý thức, thay vì chống lại chúng.
          </p>
          <p>
            Mục đích của bài tập này không phải là làm cho sự khó chịu biến mất, mà là thay đổi mối quan hệ của bạn với nó. Thay vì để sự khó chịu kiểm soát bạn, bạn sẽ học cách quan sát nó như một người ngoài cuộc, không phán xét, không phản ứng.
          </p>
          <strong className="block mt-6 mb-2">Lợi ích của việc Nhận biết sự khó chịu</strong>
          <ul className="list-disc ml-6 mb-4">
            <li><b>Giảm thiểu khổ đau tinh thần:</b> Sự khó chịu thường chỉ là một nửa câu chuyện. Nửa còn lại là phản ứng của chúng ta với nó, như sợ hãi, tức giận hay tự thương hại. Thiền giúp bạn buông bỏ những phản ứng này, từ đó giảm đáng kể khổ đau.</li>
            <li><b>Tăng khả năng chịu đựng:</b> Khi bạn học cách đối diện với sự khó chịu một cách bình tĩnh, bạn sẽ xây dựng được sự kiên cường, giúp bạn mạnh mẽ hơn khi đối mặt với những thử thách trong cuộc sống.</li>
            <li><b>Hiểu rõ hơn về bản thân:</b> Bằng cách quan sát sự khó chịu, bạn sẽ nhận ra bản chất thay đổi của nó. Bạn sẽ thấy rằng không có cảm giác nào tồn tại mãi mãi, và sự khó chịu cũng chỉ là một trạng thái nhất thời.</li>
          </ul>
          <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
          <p>Hãy dành 5-10 phút cho bài tập này.</p>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <b>Thiết lập tư thế:</b> Ngồi thoải mái trên ghế hoặc trên gối. Tư thế ổn định giúp bạn dễ dàng đối diện với sự khó chịu khi nó xuất hiện.
            </li>
            <li>
              <b>Làm nền bằng hơi thở:</b> Hít một vài hơi thở sâu để làm dịu tâm trí và đưa sự chú ý vào cơ thể. Hơi thở sẽ là điểm tựa của bạn trong suốt bài tập.
            </li>
            <li>
              <b>Hướng sự chú ý đến sự khó chịu:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Nhẹ nhàng đưa sự chú ý đến vùng có cảm giác khó chịu trên cơ thể. Đó có thể là một cơn đau nhẹ ở lưng, sự căng cứng ở cổ, hoặc cảm giác lo âu ở bụng.</li>
                <li>Nếu không có cảm giác khó chịu rõ rệt, hãy tập trung vào một vùng cơ thể có thể dễ bị căng thẳng.</li>
              </ul>
            </li>
            <li>
              <b>Quan sát mà không phán xét:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Đây là bước quan trọng nhất. Hãy nhìn vào cảm giác đó như một nhà khoa học.</li>
                <li><b>Quan sát chất lượng:</b> Nó là cảm giác tê buốt, đau nhói, âm ỉ, nóng hay lạnh?</li>
                <li><b>Quan sát hình dáng:</b> Nó có ranh giới rõ ràng không? Nó có to lên hay nhỏ đi không?</li>
                <li><b>Quan sát sự thay đổi:</b> Cảm giác đó có thay đổi theo thời gian không? Nó có xuất hiện rồi biến mất không?</li>
                <li>Hãy chỉ quan sát, không dán nhãn "tồi tệ," "đáng ghét," hay "mình muốn nó biến mất."</li>
              </ul>
            </li>
            <li>
              <b>Buông bỏ sự chống cự:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Khi bạn nhận thấy mình bắt đầu phản ứng lại sự khó chịu, hãy nhẹ nhàng ghi nhận phản ứng đó.</li>
                <li>Sau đó, từ từ buông bỏ sự chống cự và quay trở lại với việc quan sát thuần túy.</li>
              </ul>
            </li>
            <li>
              <b>Kết thúc:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Khi bạn đã sẵn sàng, hãy mở rộng sự chú ý ra toàn bộ cơ thể.</li>
                <li>Cảm nhận những vùng đang thư giãn và bình thường, cân bằng lại cảm giác.</li>
                <li>Hít một hơi thật sâu và từ từ mở mắt.</li>
              </ul>
            </li>
          </ul>
          <p>
            Thực hành này dạy bạn rằng bạn không phải là những cảm giác khó chịu của mình. Bạn là người quan sát chúng, và sự thật đó mang lại sự giải thoát.
          </p>
        </div>
      )
    },
    "27": {
      title: "Thiền với một đối tượng - Rèn luyện sự tập trung qua vật thể",
      content: (
        <div className="text-justify leading-relaxed">
          <strong className="block text-lg mb-2">Thiền với một đối tượng - Rèn luyện sự tập trung qua vật thể</strong>
          <p>
            Thiền với một đối tượng là một kỹ thuật thiền định đơn giản nhưng rất hiệu quả để rèn luyện sự tập trung của tâm trí. Thay vì sử dụng hơi thở hay cảm giác cơ thể, bạn sẽ chọn một vật bất kỳ làm "mỏ neo" để giữ tâm trí mình lại.
          </p>
          <p>
            Phương pháp này đặc biệt hữu ích cho những người mới bắt đầu, những người cảm thấy khó khăn khi tập trung vào những cảm giác trừu tượng. Việc tập trung vào một vật thể hữu hình, có thể nhìn thấy và chạm vào, sẽ giúp tâm trí bạn dễ dàng ổn định hơn.
          </p>
          <strong className="block mt-6 mb-2">Lợi ích của Thiền với một đối tượng</strong>
          <ul className="list-disc ml-6 mb-4">
            <li><b>Tăng cường sự tập trung:</b> Đây là bài tập trực tiếp nhất để huấn luyện khả năng tập trung của bạn, giúp bạn duy trì sự chú ý vào một nhiệm vụ trong thời gian dài hơn.</li>
            <li><b>Làm dịu tâm trí:</b> Khi tâm trí bạn có một điểm tập trung rõ ràng, nó sẽ ít có xu hướng chạy nhảy từ suy nghĩ này sang suy nghĩ khác, từ đó tạo ra một cảm giác bình yên sâu sắc.</li>
            <li><b>Đơn giản và dễ tiếp cận:</b> Bạn có thể thực hành bất cứ lúc nào, ở bất cứ đâu, chỉ với một vật dụng đơn giản có sẵn xung quanh bạn.</li>
            <li><b>Rèn luyện sự hiện diện:</b> Bằng cách chú ý đến từng chi tiết của một vật thể, bạn sẽ học cách hiện diện trọn vẹn với thế giới xung quanh.</li>
          </ul>
          <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
          <p>Hãy dành 5-10 phút cho bài tập này.</p>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <b>Chọn đối tượng:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Hãy chọn một vật đơn giản, không quá cầu kỳ. Đó có thể là một viên đá, một chiếc lá, một chiếc cốc, hoặc một vật nhỏ bạn yêu thích.</li>
              </ul>
            </li>
            <li>
              <b>Thiết lập không gian:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Ngồi thoải mái trên ghế hoặc trên gối.</li>
                <li>Đặt đối tượng trước mặt bạn, cách khoảng một sải tay và ở ngang tầm mắt.</li>
                <li>Nhẹ nhàng khép mắt lại trong giây lát để thư giãn.</li>
              </ul>
            </li>
            <li>
              <b>Tập trung vào đối tượng:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Từ từ mở mắt ra và nhìn vào vật đó.</li>
                <li>Quan sát một cách mềm mại, không cố gắng trừng mắt. Hãy để đôi mắt bạn thư giãn.</li>
                <li>Chú ý đến từng chi tiết: Quan sát màu sắc, hình dáng, kết cấu, những đường nét hay vết nứt của nó. Hãy tò mò như thể bạn đang nhìn thấy vật đó lần đầu tiên.</li>
                <li>Nếu bạn đang cầm vật đó trong tay, hãy cảm nhận nhiệt độ và trọng lượng của nó.</li>
              </ul>
            </li>
            <li>
              <b>Khi tâm trí đi lạc:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Sẽ có lúc tâm trí bạn đi lạc vào suy nghĩ. Điều đó hoàn toàn bình thường.</li>
                <li>Khi bạn nhận ra mình đã đi lạc, hãy nhẹ nhàng ghi nhận điều đó.</li>
                <li>Sau đó, từ từ và kiên nhẫn đưa sự chú ý quay trở lại với vật thể.</li>
              </ul>
            </li>
            <li>
              <b>Kết thúc:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Sau khi thực hành, nhẹ nhàng nhắm mắt lại.</li>
                <li>Cố gắng giữ hình ảnh của đối tượng trong tâm trí bạn.</li>
                <li>Khi hình ảnh mờ dần, hãy hít một hơi thật sâu và từ từ mở mắt, trở lại với không gian xung quanh.</li>
              </ul>
            </li>
          </ul>
          <p>
            Thiền với một đối tượng là một cách tuyệt vời để bạn tìm thấy sự bình yên và làm chủ tâm trí mình. Bạn đã sẵn sàng để biến một vật đơn giản thành một người bạn đồng hành trong thiền định chưa?
          </p>
        </div>
      )
    },
    "28": {
      title: "Thiền 12 phút - Bước tiến sâu hơn vào sự tĩnh lặng",
      content: (
        <div className="text-justify leading-relaxed">
          <strong className="block text-lg mb-2">Thiền 12 phút - Bước tiến sâu hơn vào sự tĩnh lặng</strong>
          <p>
            Rất tuyệt vời khi bạn đã sẵn sàng cho mốc 12 phút! Đây là một bước tiến quan trọng cho thấy sự kiên trì và cam kết của bạn đối với việc thực hành thiền. Khi tăng thời gian, bạn sẽ có cơ hội đi sâu hơn vào sự tĩnh lặng và cảm nhận rõ rệt những thay đổi tích cực từ bên trong.
          </p>
          <p>
            Bài thiền 12 phút này vẫn sử dụng những kỹ thuật nền tảng: Hơi thở bụng, quan sát Hơi thở tự nhiên và Buông bỏ suy nghĩ.
          </p>
          <strong className="block mt-6 mb-2">Hướng dẫn Thiền 12 phút</strong>
          <p>Hãy đặt hẹn giờ (timer) 12 phút và bắt đầu nhé!</p>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <b>Chuẩn bị (Phút 1-2):</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Tìm một nơi yên tĩnh và ngồi thẳng lưng, thoải mái trên ghế hoặc trên gối thiền.</li>
                <li>Nhẹ nhàng khép mắt lại.</li>
                <li>Hít một vài hơi thở sâu để làm dịu tâm trí và cơ thể. Hãy tưởng tượng bạn đang thở ra mọi căng thẳng.</li>
              </ul>
            </li>
            <li>
              <b>Hơi thở bụng (Phút 3-4):</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Đặt một tay lên bụng để cảm nhận rõ hơn.</li>
                <li>Hít một hơi thật sâu qua mũi, cảm nhận bụng phồng lên.</li>
                <li>Thở ra chậm rãi qua miệng, cảm nhận bụng xẹp xuống.</li>
                <li>Tiếp tục hít thở sâu, chậm và đều đặn trong khoảng 2 phút.</li>
              </ul>
            </li>
            <li>
              <b>Quan sát Hơi thở tự nhiên và Buông bỏ suy nghĩ (Phút 5-11):</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Bây giờ, hãy để hơi thở trở về nhịp điệu tự nhiên của nó.</li>
                <li>Đưa toàn bộ sự chú ý vào cảm giác của hơi thở khi nó đi vào và đi ra.</li>
                <li>Cứ để suy nghĩ đến và đi. Khi tâm trí bạn đi lạc vào một suy nghĩ, một kế hoạch hay một cảm xúc, đừng tự trách mình.</li>
                <li>Hãy nhẹ nhàng ghi nhận nó ("lo lắng," "lập kế hoạch,"...) và sau đó từ từ đưa sự chú ý quay trở lại với hơi thở.</li>
                <li>Hãy xem đây là bài tập quan trọng nhất: việc đưa sự chú ý trở lại hơi thở, không phải là việc làm cho tâm trí trống rỗng.</li>
              </ul>
            </li>
            <li>
              <b>Kết thúc (Phút 12):</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Khi tiếng chuông báo thức vang lên, hãy dành một vài giây để ngồi yên, cảm nhận toàn bộ cơ thể và sự tĩnh lặng bên trong.</li>
                <li>Hít một hơi thật sâu và từ từ mở mắt, trở lại với không gian xung quanh một cách nhẹ nhàng.</li>
              </ul>
            </li>
          </ul>
          <p>
            Chúc bạn có một buổi thiền thật hiệu quả. Khi bạn đã làm chủ được bài thiền 12 phút, bạn sẽ thấy việc tăng thời gian lên 15 hay 20 phút không còn là điều khó khăn.
          </p>
        </div>
      )
    },
    "29": {
      title: "Thiền trong không gian mở - Kết nối với thiên nhiên và sự tĩnh lặng",
      content: (
        <div className="text-justify leading-relaxed">
          <strong className="block text-lg mb-2">Thiền trong không gian mở - Kết nối với thiên nhiên và sự tĩnh lặng</strong>
          <p>
            Thiền trong không gian mở là một cách tuyệt vời để kết hợp chánh niệm với sức mạnh chữa lành của thiên nhiên. Thay vì cố gắng tìm kiếm sự tĩnh lặng tuyệt đối, bạn sẽ sử dụng chính những yếu tố tự nhiên như không khí, ánh nắng, âm thanh của chim chóc để làm điểm neo cho tâm trí mình.
          </p>
          <p>
            Bài thiền này giúp bạn cảm nhận mình là một phần của thế giới tự nhiên, từ đó mang lại cảm giác bình yên, thư thái và tiếp đất sâu sắc.
          </p>
          <strong className="block mt-6 mb-2">Lợi ích của Thiền trong không gian mở</strong>
          <ul className="list-disc ml-6 mb-4">
            <li><b>Kết nối sâu sắc:</b> Giúp bạn cảm nhận sự kết nối với thiên nhiên và vũ trụ, giảm cảm giác cô lập và tăng sự bình yên.</li>
            <li><b>Tăng cường giác quan:</b> Rèn luyện khả năng của tất cả các giác quan, từ cảm giác trên da cho đến thính giác và khứu giác.</li>
            <li><b>Giảm căng thẳng:</b> Khoa học đã chứng minh rằng việc ở trong môi trường tự nhiên giúp giảm hormone căng thẳng, và thiền sẽ khuếch đại tác dụng này.</li>
            <li><b>Sự tươi mới:</b> Năng lượng từ không khí và ánh nắng mặt trời giúp bạn cảm thấy tràn đầy sức sống và tinh thần minh mẫn hơn.</li>
          </ul>
          <strong className="block mt-6 mb-2">Hướng dẫn chi tiết cách thực hành</strong>
          <p>Hãy dành 10-15 phút cho bài tập này.</p>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <b>Chọn địa điểm:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Tìm một nơi thoải mái và an toàn ngoài trời. Đó có thể là một góc trong vườn nhà, một chiếc ghế công viên, hoặc thậm chí là ban công của bạn.</li>
              </ul>
            </li>
            <li>
              <b>Tư thế:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Ngồi thẳng lưng trên ghế hoặc trên thảm, hoặc bạn có thể nằm xuống.</li>
                <li>Nhẹ nhàng khép mắt lại hoặc nhìn mềm mại vào một điểm nào đó.</li>
              </ul>
            </li>
            <li>
              <b>Bắt đầu với hơi thở:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Hít một vài hơi thở sâu, cảm nhận không khí trong lành đi vào phổi và thư giãn cơ thể.</li>
              </ul>
            </li>
            <li>
              <b>Cảm nhận không khí và ánh nắng:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Hướng toàn bộ sự chú ý của bạn vào làn da.</li>
                <li><b>Cảm nhận không khí:</b> Cảm giác của làn gió nhẹ lướt qua mặt, cảm giác của hơi ẩm trong không khí, hoặc sự yên tĩnh của không khí khi nó đứng yên.</li>
                <li><b>Cảm nhận ánh nắng:</b> Nếu có ánh nắng, hãy cảm nhận hơi ấm của nó trên da bạn, sự nhẹ nhàng hay áp lực của nó. Hãy để hơi ấm này thấm sâu vào da.</li>
              </ul>
            </li>
            <li>
              <b>Mở rộng các giác quan:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Lắng nghe những âm thanh xung quanh: tiếng chim hót, tiếng gió thổi, tiếng xào xạc của lá cây.</li>
                <li>Chú ý đến những âm thanh của thiên nhiên mà không dán nhãn hay phán xét.</li>
              </ul>
            </li>
            <li>
              <b>Buông bỏ và quay lại:</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Khi tâm trí bạn đi lạc vào suy nghĩ, hãy nhẹ nhàng ghi nhận nó và từ từ đưa sự chú ý quay trở lại với những cảm giác trên da, như hơi ấm của ánh nắng hoặc hơi mát của không khí.</li>
              </ul>
            </li>
          </ul>
          <p>
            Thiền trong không gian mở là một cách đơn giản để bạn hòa mình vào thiên nhiên và tìm thấy sự bình yên ngay trong chính thế giới rộng lớn này.
          </p>
        </div>
      )
    },
    "30": {
      title: "Tự tạo buổi thiền của riêng bạn - Kết hợp các kỹ thuật đã học",
      content: (
        <div className="text-justify leading-relaxed">
          <strong className="block text-lg mb-2">Tự tạo buổi thiền của riêng bạn - Kết hợp các kỹ thuật đã học</strong>
          <p>
            Chúc mừng bạn đã đi đến bước này của hành trình! Bạn đã học được rất nhiều kỹ thuật thiền khác nhau, từ việc quan sát hơi thở, cảm nhận cơ thể cho đến việc làm bạn với những suy nghĩ và cảm xúc.
          </p>
          <p>
            Giờ là lúc bạn có thể tự trở thành người hướng dẫn thiền cho chính mình. Giống như một đầu bếp đã học đủ các kỹ năng nấu ăn, bạn có thể kết hợp các kỹ thuật đã học để tạo ra một "món ăn tinh thần" phù hợp nhất với nhu cầu của mình vào mỗi ngày.
          </p>
          <strong className="block mt-6 mb-2">Các bước tự tạo một buổi thiền của riêng bạn</strong>
          <p>Một buổi thiền hiệu quả không cần phải phức tạp. Bạn có thể xây dựng nó theo cấu trúc 3 phần đơn giản:</p>
          <ol className="list-decimal ml-6 mb-4">
            <li>
              <b>Bắt đầu (Khoảng 1-2 phút)</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Đây là giai đoạn "khởi động," giúp bạn thoát khỏi những bận rộn và chuyển vào trạng thái tĩnh tâm.</li>
                <li>Lựa chọn phổ biến nhất: Bắt đầu bằng Hơi thở bụng hoặc Hơi thở tự nhiên. Hít một vài hơi thở sâu, có ý thức để làm dịu tâm trí và cơ thể.</li>
                <li><b>Mục đích:</b> Đưa sự chú ý của bạn từ thế giới bên ngoài vào bên trong.</li>
              </ul>
            </li>
            <li>
              <b>Phát triển (Phần chính của buổi thiền)</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Sau khi đã làm dịu tâm trí, hãy lắng nghe xem cơ thể và tâm trí bạn đang cần gì và chọn kỹ thuật phù hợp.</li>
                <li>
                  <b>Khi bạn cảm thấy căng thẳng, bồn chồn:</b> Hãy chọn những kỹ thuật tập trung vào cơ thể để tiếp đất, như Thiền đi bộ hoặc Thiền đứng.
                </li>
                <li>
                  <b>Khi tâm trí bạn đang chạy đua không ngừng:</b> Hãy cho tâm trí một điểm tựa rõ ràng. Sử dụng Thiền với một đối tượng hoặc Thiền với âm thanh. Việc tập trung vào một vật thể hoặc âm thanh bên ngoài có thể hiệu quả hơn việc cố gắng dẹp bỏ suy nghĩ.
                </li>
                <li>
                  <b>Khi bạn cảm thấy đau nhức hoặc nặng nề:</b> Hãy sử dụng Thiền Quét Cơ Thể hoặc Nhận biết cảm giác khó chịu. Chú tâm vào những cảm giác ở vai/cổ hay tay/chân để giải phóng căng thẳng.
                </li>
                <li>
                  <b>Khi muốn nuôi dưỡng cảm xúc tích cực:</b> Hãy tập trung vào những cảm giác trong tim với Thiền lòng biết ơn.
                </li>
                <li>
                  <b>Khi muốn đi vào giấc ngủ:</b> Kết hợp Hơi thở bụng với một bài Quét cơ thể từ đầu đến chân.
                </li>
              </ul>
            </li>
            <li>
              <b>Kết thúc (Khoảng 1-2 phút)</b>
              <ul className="list-disc ml-6 mt-2">
                <li>Đây là giai đoạn "hạ cánh" để bạn chuyển từ trạng thái thiền trở lại với cuộc sống.</li>
                <li>Hít một vài hơi thở sâu có ý thức.</li>
                <li>Mở rộng nhận thức ra toàn bộ cơ thể.</li>
                <li>Cảm nhận sự tiếp xúc của cơ thể với ghế hoặc mặt sàn.</li>
                <li>Cảm nhận những âm thanh xung quanh.</li>
                <li>Từ từ mở mắt ra và trở lại với không gian.</li>
              </ul>
            </li>
          </ol>
          <strong className="block mt-6 mb-2">Lời khuyên cuối cùng cho hành trình của bạn</strong>
          <ul className="list-disc ml-6 mb-4">
            <li><b>Không có "đúng" hay "sai":</b> Đừng cố gắng tìm kiếm sự hoàn hảo. Buổi thiền tốt nhất là buổi thiền mà bạn thực sự làm.</li>
            <li><b>Kiên nhẫn:</b> Đừng thất vọng khi tâm trí đi lạc. Chính hành động nhẹ nhàng đưa sự chú ý quay lại là trái tim của thiền.</li>
            <li><b>Hãy lắng nghe bản thân:</b> Ngày hôm nay bạn cần sự bình yên, ngày mai bạn có thể cần sự tập trung. Hãy tin tưởng vào trực giác của mình.</li>
          </ul>
          <p>
            Chúc mừng bạn đã hoàn thành trọn vẹn hành trình này! Giờ đây, bạn đã có đủ công cụ để tự mình tìm thấy sự bình yên và hạnh phúc trong mọi khoảnh khắc của cuộc sống.
          </p>
        </div>
      )
    },
    //
}

export default function BeginnerLessonPage() {
  const params = useParams();
  const id = params?.id as string;
  const lesson = lessonContents[id];

  if (!lesson) {
    return (
      <main className="max-w-2xl mx-auto py-12 px-4">
        <h1 className="text-xl font-bold text-[#a97c50] mb-6">Bài học không tồn tại</h1>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto py-12 px-4">
      <h1 className="text-2xl font-bold text-[#a97c50] mb-6">{lesson.title}</h1>
      <div className="bg-white rounded-lg shadow p-6 text-zinc-800">
        {lesson.content}
      </div>
    </main>
  );
}
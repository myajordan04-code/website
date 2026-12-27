<?php
if(isset($_POST) && !empty($_POST)){
	$full_name = (isset($_POST['full_name']))?$_POST['full_name']:'';
	$first_name = (isset($_POST['first_name']))?$_POST['first_name']:'';
	$middle_name = (isset($_POST['middle_name']))?$_POST['middle_name']:'';
	$last_name = (isset($_POST['last_name']))?$_POST['last_name']:'';
	$email = (isset($_POST['email']))?$_POST['email']:'';
	$subject = (isset($_POST['subject']))?$_POST['subject']:'';
	$message = (isset($_POST['message']))?$_POST['message']:'';
	$contact_no = (isset($_POST['contact_no']))?$_POST['contact_no']:'';
	$service = (isset($_POST['service']))?htmlspecialchars(trim($_POST['service']), ENT_QUOTES, 'UTF-8'):'';

	// latest_version form sends a single "name" field
	if($full_name == '' && isset($_POST['name'])){
		$full_name = $_POST['name'];
	}
	if($full_name == ''){
		$full_name =  $first_name.' '.$middle_name.' '.$last_name;
	}

	// escape user input, it is placed inside an HTML mail
	$full_name = htmlspecialchars(trim($full_name), ENT_QUOTES, 'UTF-8');
	$email = htmlspecialchars(trim($email), ENT_QUOTES, 'UTF-8');
	$subject = htmlspecialchars(trim($subject), ENT_QUOTES, 'UTF-8');
	$message = nl2br(htmlspecialchars(trim($message), ENT_QUOTES, 'UTF-8'));

	$formType = (isset($_POST['form_type']))?$_POST['form_type']:'';
	$sendMessage = $mailSubject = '';
	if($formType == 'contact'){
		$mailSubject = 'Contact Details';
		$sendMessage = "<p>Hello,</p><p>".$full_name." has sent a message having </p><p><b>Subject:</b> ".$subject."</p><p><b>Email id:</b> ".$email."</p>".($service != '' ? "<p><b>Interested in:</b> ".$service."</p>" : "")."<p><b>Query is:</b> ".$message."</p>";
	}elseif($formType == 'inquiry'){
		$mailSubject = 'Inquiry Details';
		$sendMessage = '';
	}

	if($sendMessage != ''){
		$fromEmail = 'noreply@yourdomain.com'; // change to an address on your domain
		$toEmail = 'your@email.com'; // change to the address that should receive messages

		$headers = "MIME-Version: 1.0" . "\r\n";
		$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
		$headers .= "From: <$fromEmail>" . "\r\n";

		if(mail($toEmail , $mailSubject , $sendMessage , $headers )){
			echo 1;
		}else{
			echo 0;
		}
	}else{
		echo 0;
	}
}else{
	echo 0;
}

?>
